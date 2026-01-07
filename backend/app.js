require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const { body, validationResult } = require('express-validator');
const http = require('http');
const socketIo = require('socket.io');
const translate = require('translate-google');

const Driver = require('./models/Driver');
const Package = require('./models/Package');

const app = express();
const PORT_NUMBER = process.env.PORT || 8080;

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/pdma_database', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes

// Get all drivers
app.get('/32196741/vansh/api/v1/drivers', async (req, res) => {
  try {
    console.log('Backend: Fetching all drivers');
    const drivers = await Driver.find();
    console.log('Drivers found:', drivers.length);
    res.json(drivers);
  } catch (error) {
    console.error('Error fetching drivers:', error);
    res.status(500).json({ message: 'Error fetching drivers' });
  }
});

// Add a new driver
app.post('/32196741/vansh/api/v1/drivers/add', [
  body('driver_name').isLength({ min: 3, max: 20 }),
  body('driver_department').isIn(['Food', 'Furniture', 'Electronic']),
  body('driver_license').isLength({ min: 5, max: 5 }),
  body('driver_isActive').isBoolean()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const newDriver = new Driver(req.body);
    newDriver.driver_id = newDriver.generateDriverId();
    const savedDriver = await newDriver.save();
    res.status(201).json(savedDriver);
  } catch (error) {
    res.status(400).json({ message: 'Error adding driver', error: error.message });
  }
});

// Delete a driver
app.delete('/32196741/vansh/api/v1/drivers', async (req, res) => {
    const driverId = req.query.id;
    console.log('Attempting to delete driver with ID:', driverId);
    
    try {
      // Use findOneAndDelete instead of findByIdAndDelete
      const deletedDriver = await Driver.findOneAndDelete({ driver_id: driverId });
      
      if (deletedDriver) {
        console.log('Driver deleted:', deletedDriver);
        res.json({ message: 'Driver deleted successfully', driver: deletedDriver });
      } else {
        console.log('Driver not found with ID:', driverId);
        res.status(404).json({ message: 'Driver not found' });
      }
    } catch (error) {
      console.error('Error deleting driver:', error);
      res.status(500).json({ message: 'Error deleting driver', error: error.message });
    }
  });

// Update a driver
app.put('/32196741/vansh/api/v1/drivers', async (req, res) => {
    try {
      const updatedDriver = await Driver.findByIdAndUpdate(
        req.body._id,
        req.body,
        { new: true }
      );
      if (updatedDriver) {
        res.json(updatedDriver);
      } else {
        res.status(404).json({ message: 'Driver not found' });
      }
    } catch (error) {
      console.error('Error updating driver:', error);
      res.status(400).json({ message: 'Error updating driver' });
    }
  });

// Get a driver by ID
app.get('/32196741/vansh/api/v1/drivers/:id', async (req, res) => {
  try {
    const driver = await Driver.findById(req.params.id);
    if (!driver) {
      return res.status(404).json({ message: 'Driver not found' });
    }
    res.json(driver);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching driver' });
  }
});

// Get all packages
app.get('/32196741/vansh/api/v1/packages', async (req, res) => {
  try {
    const packages = await Package.find().populate('driver', 'driver_id');
    res.json(packages);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching packages' });
  }
});

// Add a new package
app.post('/32196741/vansh/api/v1/packages/add', async (req, res) => {
  try {
    console.log('Received package data:', req.body);
    const newPackage = new Package(req.body);
    newPackage.package_id = newPackage.generatePackageId();
    
    if (req.body.driver) {
      newPackage.driver = req.body.driver;
      newPackage.isAllocated = true;
    }

    const savedPackage = await newPackage.save();
    
    if (req.body.driver) {
      await Driver.findByIdAndUpdate(
        req.body.driver,
        { $push: { assigned_packages: savedPackage._id } }
      );
    }

    console.log('Package saved successfully:', savedPackage);
    res.status(201).json(savedPackage);
  } catch (error) {
    console.error('Error adding package:', error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Error adding package', error: error.message });
  }
});

// Delete a package
app.delete('/32196741/vansh/api/v1/packages/:id', async (req, res) => {
  try {
    const deletedPackage = await Package.findByIdAndDelete(req.params.id);
    if (deletedPackage) {
      await Driver.updateOne(
        { assigned_packages: deletedPackage._id },
        { $pull: { assigned_packages: deletedPackage._id } }
      );
      res.json({ message: 'Package deleted successfully' });
    } else {
      res.status(404).json({ message: 'Package not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error deleting package' });
  }
});

// Update a package
app.put('/32196741/vansh/api/v1/packages', async (req, res) => {
  try {
    console.log('Received update request:', req.body);
    const updatedPackage = await Package.findByIdAndUpdate(
      req.body._id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedPackage) {
      return res.status(404).json({ message: 'Package not found' });
    }
    console.log('Package updated:', updatedPackage);
    res.json(updatedPackage);
  } catch (error) {
    console.error('Error updating package:', error);
    res.status(400).json({ message: 'Error updating package', error: error.message });
  }
});

// Get a package by ID
app.get('/32196741/vansh/api/v1/packages/:id', async (req, res) => {
  try {
    const package = await Package.findById(req.params.id);
    if (!package) {
      return res.status(404).json({ message: 'Package not found' });
    }
    res.json(package);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching package' });
  }
});

// Get statistics
app.get('/32196741/vansh/api/v1/statistics', async (req, res) => {
  try {
    const totalDrivers = await Driver.countDocuments();
    const totalPackages = await Package.countDocuments();
    const activeDrivers = await Driver.countDocuments({ driver_isActive: true });
    const allocatedPackages = await Package.countDocuments({ isAllocated: true });

    res.json({
      totalDrivers,
      totalPackages,
      activeDrivers,
      allocatedPackages
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching statistics' });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// Set up Socket.io
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:4200",
    methods: ["GET", "POST"]
  }
});


io.on('connection', (socket) => {
  console.log('New client connected');

  socket.on('translate', async (data) => {
    try {
      console.log('Translating:', data.description, 'to', data.targetLanguage);
      const translation = await translate(data.description, {to: data.targetLanguage});
      console.log('Translation result:', translation);
      socket.emit('translationComplete', {
        packageId: data.packageId,
        translatedText: translation
      });
    } catch (error) {
      console.error('Translation error:', error);
      socket.emit('translationError', { error: 'Translation failed', details: error.message });
    }
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});

// Start the server
server.listen(PORT_NUMBER, () => {
  console.log(`Server running on http://localhost:${PORT_NUMBER}`);
});