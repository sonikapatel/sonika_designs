import CaseStudyPage from "../caseStudy/CaseStudyPage";
import { SQUARE, SQUARE_NAV, SQUARE_BLOCKS } from "./squareData";
import MadLibs from "./madLibs";
import { SquareSection, SquareMediaStack, SquarePhoneCard, SquareCarousel, SquarePrototype } from "./squareBlocks";
import "./squareStyle.css";

const CUSTOM_BLOCKS = {
  "mad-libs": MadLibs,
  "sq-section": SquareSection,
  "sq-media-stack": SquareMediaStack,
  "sq-phone-card": SquarePhoneCard,
  "sq-carousel": SquareCarousel,
  "sq-prototype": SquarePrototype,
};

export default function SquarePage() {
  return (
    <CaseStudyPage meta={SQUARE} nav={SQUARE_NAV} blocks={SQUARE_BLOCKS} custom={CUSTOM_BLOCKS} />
  );
}
