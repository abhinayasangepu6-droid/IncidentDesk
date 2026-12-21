const router = require('express').Router();
const c = require('../controllers/incidentController');
const validateId = require('../middleware/validateId');

router.get('/stats', c.getStats); // must be before '/:id'
router.route('/').get(c.getIncidents).post(c.createIncident);
router.route('/:id').get(validateId, c.getIncident).put(validateId, c.updateIncident).delete(validateId, c.deleteIncident);

module.exports = router;
