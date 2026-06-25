"use client";

import { useState } from "react";
import ProgressSteps from "@/components/ProgressSteps";
import CategoryStep from "@/components/sections/CategoryStep";
import DetailsStep from "@/components/sections/DetailsStep";
import AiAutofillModal, { type AnalyzeResult } from "@/components/AiAutofillModal";

type Category = { top: string; sub: string };

export default function AdFlow() {
  const [step, setStep] = useState(0);
  const [category, setCategory] = useState<Category | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  // AI auto-fill modal — opened on demand from the category step.
  const [modalOpen, setModalOpen] = useState(false);

  function selectCategory(top: string, sub: string) {
    setCategory({ top, sub });
    setStep(1);
  }

  function applyAiResult(result: AnalyzeResult, photoUrl: string | null) {
    setCategory({ top: result.category, sub: result.subcategory });
    setTitle(result.title);
    setDescription(result.description);
    setPhoto(photoUrl);
    setStep(1);
    setModalOpen(false);
  }

  return (
    <>
      <ProgressSteps
        currentStep={step}
        onStepClick={(i) => {
          if (i <= step) setStep(i);
        }}
      />

      {step === 0 ? (
        <CategoryStep
          onSelect={selectCategory}
          onOpenAi={() => setModalOpen(true)}
        />
      ) : (
        <DetailsStep
          category={category}
          title={title}
          description={description}
          photo={photo}
          onTitleChange={setTitle}
          onDescriptionChange={setDescription}
          onRemovePhoto={() => setPhoto(null)}
        />
      )}

      <AiAutofillModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onResult={applyAiResult}
      />
    </>
  );
}
