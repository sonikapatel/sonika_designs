import CaseStudyPage from "../caseStudy/CaseStudyPage";
import { ROLLOUT, ROLLOUT_NAV, ROLLOUT_BLOCKS } from "./rolloutData";
import { CoreValueFlow, Question, VersionCarousel } from "./rolloutBlocks";

const CUSTOM_BLOCKS = {
  "core-value-flow": CoreValueFlow,
  question: Question,
  "version-carousel": VersionCarousel,
};

export default function RolloutPage() {
  return <CaseStudyPage meta={ROLLOUT} nav={ROLLOUT_NAV} blocks={ROLLOUT_BLOCKS} custom={CUSTOM_BLOCKS} />;
}
