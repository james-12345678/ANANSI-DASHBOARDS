import React from "react";

interface LessonContentProps {
  content: unknown;
}

function normalizeContent(input: unknown): any | null {
  if (!input) return null;
  // If string that looks like JSON, try to parse
  if (typeof input === "string") {
    const trimmed = input.trim();
    if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
      try {
        return JSON.parse(trimmed);
      } catch {
        // Not valid JSON, render as plain text block later
        return { introduction: input };
      }
    }
    // Plain text string
    return { introduction: input };
  }
  // Already an object/array
  return input as any;
}

export const StructuredLessonContent: React.FC<LessonContentProps> = ({ content }) => {
  const data = normalizeContent(content);
  if (!data || typeof data !== "object") return null;

  const c = data as any;

  return (
    <div className="space-y-8">
      {/* Title */}
      {c.lessonTitle && (
        <h1 className="text-3xl font-bold">{c.lessonTitle}</h1>
      )}

      {/* Introduction */}
      {c.introduction && (
        <section>
          <h2 className="text-xl font-semibold">Introduction</h2>
          <p className="text-gray-700 whitespace-pre-line">{c.introduction}</p>
        </section>
      )}

      {/* Prerequisites */}
      {Array.isArray(c.prerequisites) && c.prerequisites.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold">Prerequisites</h2>
          <ul className="list-disc pl-6">
            {c.prerequisites.map((p: string, i: number) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Lesson Overview */}
      {c.lessonOverview && (
        <section>
          <h2 className="text-xl font-semibold">Lesson Overview</h2>
          <p className="text-gray-700 whitespace-pre-line">{c.lessonOverview}</p>
        </section>
      )}

      {/* Learning Objectives */}
      {Array.isArray(c.learningObjectives) && c.learningObjectives.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold">Learning Objectives</h2>
          <ul className="list-disc pl-6">
            {c.learningObjectives.map((o: string, i: number) => (
              <li key={i}>{o}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Key Concepts */}
      {Array.isArray(c.keyConcepts) && c.keyConcepts.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold">Key Concepts</h2>
          <div className="grid gap-4">
            {c.keyConcepts.map((kc: any, i: number) => (
              <div key={i} className="p-4 border rounded-lg shadow bg-white">
                {kc.concept && <h3 className="font-bold text-lg">{kc.concept}</h3>}
                {kc.detailedExplanation && <p className="mt-1">{kc.detailedExplanation}</p>}
                {kc.realLifeConnections && (
                  <p className="italic text-gray-600 mt-1">{kc.realLifeConnections}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Content Order */}
      {Array.isArray(c.contentOrder) && c.contentOrder.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold">Content Order</h2>
          <ol className="list-decimal pl-6">
            {c.contentOrder.map((item: string, i: number) => (
              <li key={i}>{item}</li>
            ))}
          </ol>
        </section>
      )}

      {/* Examples */}
      {Array.isArray(c.workedExamples || c.examples) && (c.workedExamples || c.examples).length > 0 && (
        <section>
          <h2 className="text-xl font-semibold">Examples</h2>
          {(c.workedExamples || c.examples).map((ex: any, i: number) => (
            <div key={i} className="p-4 border rounded-lg bg-blue-50">
              {ex.title && <h3 className="font-bold">{ex.title}</h3>}
              {Array.isArray(ex.steps) && (
                <ol className="list-decimal pl-6">
                  {ex.steps.map((s: string, j: number) => (
                    <li key={j}>{s}</li>
                  ))}
                </ol>
              )}
              {ex.explanation && (
                <p className="mt-2 text-sm text-gray-700">{ex.explanation}</p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Assessment */}
      {c.assessment && (
        <section>
          <h2 className="text-xl font-semibold">Assessment</h2>
          {Array.isArray(c.assessment.formative) && (
            <>
              <h3 className="font-medium mt-2">Formative</h3>
              <ul className="list-disc pl-6">
                {c.assessment.formative.map((q: any, i: number) => (
                  <li key={i}>{q.question}</li>
                ))}
              </ul>
            </>
          )}
          {Array.isArray(c.assessment.summative) && (
            <>
              <h3 className="font-medium mt-4">Summative</h3>
              <ul className="list-disc pl-6">
                {c.assessment.summative.map((q: any, i: number) => (
                  <li key={i}>{q.question}</li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}

      {/* Summary */}
      {c.summary && (
        <section>
          <h2 className="text-xl font-semibold">Summary</h2>
          <p className="whitespace-pre-line">{c.summary}</p>
        </section>
      )}

      {/* Key Takeaways */}
      {Array.isArray(c.keyTakeaways) && c.keyTakeaways.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold">Key Takeaways</h2>
          <ul className="list-disc pl-6">
            {c.keyTakeaways.map((k: string, i: number) => (
              <li key={i}>{k}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

export default StructuredLessonContent;
