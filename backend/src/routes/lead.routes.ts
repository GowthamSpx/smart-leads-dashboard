import { Router } from 'express';
import { createLead, deleteLead, getLeadById, getLeads, updateLead } from '../controllers/lead.controller';
import { authorize, protect } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate';
import { createLeadSchema, updateLeadSchema } from '../validators/lead.validator';

const router = Router();

router.use(protect);
router.route('/').get(getLeads).post(validate(createLeadSchema), createLead);
router.route('/:id').get(getLeadById).put(validate(updateLeadSchema), updateLead).delete(authorize('admin'), deleteLead);

export default router;
