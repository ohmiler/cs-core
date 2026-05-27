# CS Core

CS Core is a learning roadmap for computer science fundamentals in the AI era. It defines the learning domain in terms of learner journey and curriculum concepts, independent of the website implementation.

## Language

**Learner**:
A person starting from no prior computer science or programming background who wants a structured path toward practical fluency.
_Avoid_: Developer, junior engineer, student

**Learning Path**:
The primary ordered route through the curriculum, where each step assumes the Learner has completed the required earlier steps.
_Avoid_: Roadmap, track, syllabus

**Stage**:
A major section of the Learning Path that groups lessons by prerequisite depth, moving from computing mindset through AI-era engineering.
_Avoid_: Module, unit, section

**Technical Term Pair**:
A key concept presented in Thai with its English term alongside it, so the Learner can understand locally and still recognize global technical language.
_Avoid_: Translation-only term, English-only term

**AI-Era Software Builder**:
The intended Learner outcome: someone who can use AI-assisted tools to build software while still understanding enough computer science to evaluate, debug, and design the work.
_Avoid_: ML engineer, competitive programmer, backend engineer

**Lesson Outcome**:
The concrete ability a Learner should gain from one lesson, demonstrated through an explanation, tangible example, AI-assisted study prompt or checklist, and short exercise.
_Avoid_: Article, chapter, post

**Draft Lesson**:
A named future lesson that appears in the Learning Path but does not yet provide the full Lesson Outcome.
_Avoid_: Placeholder, stub, coming soon

**First Programming Language**:
The language used for the Learner's first programming examples, beginning with JavaScript concepts and later introducing TypeScript for stronger software design.
_Avoid_: Starter language, teaching language

**Code Example**:
A static, syntax-highlighted code sample used to explain a concept or support an exercise; in v1 it is not an in-browser runnable playground.
_Avoid_: Playground, sandbox, live editor

## Example Dialogue

Domain expert: "Can the Learner understand this topic without knowing how to code yet?"

Developer: "If not, we either need a prerequisite lesson or move this topic later in the Learning Path."

Domain expert: "Where does networking belong?"

Developer: "Networking should be a later Stage, after the Learner already understands programming foundations and basic systems."

Domain expert: "Should we translate every term?"

Developer: "We should write the explanation in Thai and keep each important Technical Term Pair visible."

Domain expert: "Are we training the Learner to become an ML researcher?"

Developer: "No. The target is an AI-Era Software Builder who can use AI productively without losing technical judgment."

Domain expert: "Is this lesson done once the explanation is written?"

Developer: "Not yet. A Lesson Outcome needs a tangible example, an AI-assisted study prompt or checklist, and a short exercise."

Domain expert: "Can later Stages appear before their lessons are written?"

Developer: "Yes, but those entries are Draft Lessons until each one provides the full Lesson Outcome."

Domain expert: "Should early examples use Python because it is beginner-friendly?"

Developer: "No. The First Programming Language is JavaScript first, then TypeScript, because it connects the Learning Path to the web software the Learner will eventually build."

Domain expert: "Can the Learner run code directly inside the lesson?"

Developer: "Not in v1. A Code Example is static and syntax-highlighted, while runnable playgrounds can come later."
