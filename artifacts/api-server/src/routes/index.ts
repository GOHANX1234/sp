import { Router, type IRouter } from "express";
import healthRouter from "./health";
import articlesRouter from "./articles";
import doctorsRouter from "./doctors";
import servicesRouter from "./services";
import appointmentsRouter from "./appointments";
import testimonialsRouter from "./testimonials";
import statsRouter from "./stats";
import healthGuideRouter from "./health-guide";
import homeDataRouter from "./home-data";

const router: IRouter = Router();

router.use(healthRouter);
router.use(homeDataRouter);
router.use(articlesRouter);
router.use(doctorsRouter);
router.use(servicesRouter);
router.use(appointmentsRouter);
router.use(testimonialsRouter);
router.use(statsRouter);
router.use(healthGuideRouter);

export default router;
