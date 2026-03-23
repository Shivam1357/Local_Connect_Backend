const express = require('express');
const router = express.Router();
const vendorController = require('../controllers/vendorController');
const authMiddleware = require('../middleware/authMiddleware');
const upload = require('../config/multerConfig');


// Register as a service provider (Caterer)
router.post('/register', authMiddleware, vendorController.registerVendor);

// Add a new service
router.post('/add-service', authMiddleware, vendorController.addService);

// Get all services of a caterer
router.get('/my-services', authMiddleware, vendorController.getMyServices);


// Upload images for a service
router.post('/upload-image', authMiddleware, upload.single("image"), vendorController.uploadServiceImages);


router.get('/list-vendors', vendorController.listVendors);



router.get('/services', vendorController.getServicesByProvider);


router.get('/list-services', vendorController.getAllServicesWithProviders);


router.get('/services/:service_id', vendorController.getServiceById);


router.get('/bookings', authMiddleware, vendorController.getProviderBookings);


router.post('/send-payment-request', authMiddleware, vendorController.sendPaymentRequest);


module.exports = router;