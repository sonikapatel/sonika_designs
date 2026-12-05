import CaseStudyPage from "../caseStudy/CaseStudyPage";
import { ROLLOUT, ROLLOUT_NAV, ROLLOUT_BLOCKS } from "./rolloutData";
import { CoreValueFlow, Question, VersionCarousel } from "./rolloutBlocks";
import PostItScramble from "./postits";
import CheckInFlow from "./checkInFlow";

const CUSTOM_BLOCKS = {
  "core-value-flow": CoreValueFlow,
  question: Question,
  "version-carousel": VersionCarousel,
  "card-sort": PostItScramble,
  "check-in-flow": CheckInFlow,
};

export default function RolloutPage() {
  return <CaseStudyPage meta={ROLLOUT} nav={ROLLOUT_NAV} blocks={ROLLOUT_BLOCKS} custom={CUSTOM_BLOCKS} />;
}
