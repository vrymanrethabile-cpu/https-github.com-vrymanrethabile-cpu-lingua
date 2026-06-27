import { Router, type IRouter } from "express";
import healthRouter from "./health";
import languagesRouter from "./languages";
import curriculumRouter from "./curriculum";
import vocabRouter from "./vocab";
import exercisesRouter from "./exercises";
import progressRouter from "./progress";
import practiceRouter from "./practice";

const router: IRouter = Router();

router.use(healthRouter);
router.use(languagesRouter);
router.use(curriculumRouter);
router.use(vocabRouter);
router.use(exercisesRouter);
router.use(progressRouter);
router.use(practiceRouter);

export default router;
