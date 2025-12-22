"use client";

import { FC } from "react";
import IngredientsFocusedBundles from "../sections/ingredients-focused-bundles";
import ExpertCuratedSetsForEverySkinConcern from "../sections/expert-curated-Sets-for-every-skin-concern";
import GlowGoalCard from "../sections/whats-your-glow-goal";


const BundlesTemplate: FC = () => {
  return (
    <div className="">
      <ExpertCuratedSetsForEverySkinConcern />
      <IngredientsFocusedBundles />
      <GlowGoalCard />
    </div>
  );
};

export default BundlesTemplate;