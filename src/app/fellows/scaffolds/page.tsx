"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import ChristaImage from "../../public /Christa.png";
import JihanImage from "../../public /Jihan.png";
import JackImage from "../../public /Jack.png";

const scaffolds = [
  {
    id: "jihan",
    fellow: "Jihan Mehideen",
    image: JihanImage,
    title: "Notetaking Scaffold",
    tagline: "A gentler, more flexible way for students to hold onto their thinking.",
    senseMaking: [
      "Push students to connect evidence with notetaking.",
      "Offer more choices to express ideas—labels, lists, short descriptors, and sketches—which creates more motivation and multiple modes of seeing one’s ideas and thoughts.",
      "Provide an opportunity to improve the intake of information.",
    ],
    coreTool: ["Regular journaling in their science notebooks"],
    facilitationSupport: [
      "Model notetaking; it is not much intuition or a natural desire to copy verbatim.",
      "Put note-taking tips in the front of the journal.",
      "Allow students to make their illustrations first, followed by labels for drawings, and then move to short phrases or sentences.",
      "The volume of writing increases through the year as students gain confidence and familiarity.",
      "Establish firm, but manageable, participation norms.",
      "Share the rubric in the journal.",
      "Set high expectations and provide consistent reminders.",
      "Respond to students’ interests to inspire writing.",
      "Hold individual check-ins about once a month.",
      "Have students self-grade their writing, with opportunities for rewrites. This allows honesty and ownership of their work.",
    ],
    example:
      "Write about the impact of a new dam on salmon population, a staggered task with one-on-one teacher discussions to unpack the style and highlight its science content.",
  },
  {
    id: "jack",
    fellow: "Jack McLarnon",
    image: JackImage,
    title: "Activator for Scientific Inquiry through Literacy",
    tagline: "A small invitation at the start of class can open the door to language and curiosity.",
    senseMaking: [
      "Provide access to academic language, inquiry, and content for the upcoming science text.",
      "Balance scientific inquiry and genre-specific language, including vocabulary and verbs.",
      "Elicit student ideas and get students hooked into a new idea.",
      "Prepare students to ask “why” questions about upcoming science concepts.",
    ],
    coreTool: [
      "Speaking: Interactive visuals",
      "Writing: Visuals and hypotheticals",
      "Reading: Color-coded morphology, preview passage for text features, and visually supported vocabulary",
    ],
    facilitationSupport: [
      "Take 5–15 minutes at the start of class and establish a routine of activators before the main lesson.",
      "Implement the activators in small groups.",
      "For expressive language domains, use visuals and fun topics to discuss.",
      "Prepare students to write with simple note catchers.",
      "Get students into a mindset of critical thinking.",
      "Help students think of themselves as the learners.",
      "Make content relatable so students want to engage.",
    ],
    example: "",
  },
  {
    id: "christa",
    fellow: "Christa Iwanowski",
    image: ChristaImage,
    title: "Reasoning Scaffold",
    tagline: "Questions that help students slow down, notice, and explain their thinking.",
    senseMaking: [
      "Push students to think about the why.",
      "Use a cause-and-effect lens to reason about a phenomenon or design solution.",
      "Create opportunities to make thinking and ideas visible.",
      "Create opportunities for students to be comfortable and confident in their exploratory learning.",
    ],
    coreTool: [
      "As students work on their design tasks or science investigations, plan mid- and end-point whole-class discussions.",
    ],
    facilitationSupport: [
      "Model meaningful discussion by running discussions that leverage open-ended questions and move away from simple yes-or-no answers. Use general topics of everyday interest that are not directly related to design tasks or investigations.",
      "Avoid the urge to evaluate student responses as correct or incorrect.",
      "Avoid the urge to align student responses with teacher ideas.",
      "Help students build from observations to looking for causal mechanisms that go beyond visual levels.",
      "Model talking about cause and effect using tactile experience. For example, demonstrate a rolling ball hitting and knocking off a wooden block. Next ask, “What caused the wooden block to fall?” Later transition to, “Why did the ball make the block fall?” Based on the grade level, climb up the cognitive complexity in reasoning.",
      "Avoid giving opinions and avoid reasoning through any student’s answers, whether correct or incorrect.",
      "Summarize some student responses, especially answers that are long or sound confusing to other students.",
      "Use prompts such as “Tell me more” when additional explanation is needed.",
      "Carve out time for multiple share-outs or check-ins for each task. This takes away anxiety because many students may view the end-of-task discussion as an assessment or as the teacher looking for the right answer.",
      "Encourage the use of objects or props when students explain or share, if needed.",
    ],
    example:
      "Discussion focused on Simple Machines. Students have learned about simple machines and are now designing appropriate simple machines as part of design tasks.\n\na. I have a heavy object. If we needed to move a very heavy object, how do you suggest we can move it?\nb. Can you think of any ways where we can use other objects to help us move these very large objects?\nc. Let’s think of simple machines. In this case, can you think of and suggest which simple machine you would use?\nd. Can you share why you selected this simple machine in this case?\ne. I was looking at a scissor. I am thinking that this is a simple machine, but I don’t exactly know why. Can you please help me understand why a scissor is a simple machine?\nf. What would you classify scissors as? Would you say they are a wedge or a lever? I want you to tell me what you think and then explain why.",
  },
];

function ScaffoldSection({
  title,
  items,
  icon,
}: {
  title: string;
  items: string[];
  icon: string;
}) {
  return (
    <div className="rounded-2xl border border-amber-100 bg-[#fffaf2] p-4 sm:p-5">
      <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-amber-800">
        <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-full bg-amber-100 text-base text-amber-900">
          {icon}
        </span>
        {title}
      </h3>
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-slate-700">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function ScaffoldsPage() {
  const [query, setQuery] = useState("");
  const [openScaffolds, setOpenScaffolds] = useState<Set<string>>(
    () => new Set(scaffolds.map((scaffold) => scaffold.id)),
  );

  const filteredScaffolds = scaffolds.filter((scaffold) => {
    const searchableText = [
      scaffold.fellow,
      scaffold.title,
      ...scaffold.senseMaking,
      ...scaffold.coreTool,
      ...scaffold.facilitationSupport,
      scaffold.example,
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(query.toLowerCase().trim());
  });

  const toggleScaffold = (id: string) => {
    setOpenScaffolds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAll = () => setOpenScaffolds(new Set(scaffolds.map((scaffold) => scaffold.id)));
  const collapseAll = () => setOpenScaffolds(new Set());

  return (
    <main className="min-h-screen bg-linear-to-br from-amber-50 via-stone-50 to-sky-100 px-4 py-10 text-slate-900 sm:px-8 sm:py-16 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/fellows"
          className="sticky top-4 z-20 inline-flex items-center rounded-full border border-white/50 bg-blue-950/95 px-4 py-2 text-sm font-semibold text-white shadow-lg backdrop-blur transition hover:-translate-y-0.5 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-950"
        >
          <span aria-hidden="true" className="mr-2">←</span> Back to Teacher Fellows
        </Link>

        <header className="relative mt-8 overflow-hidden rounded-4xl border border-amber-200/70 bg-[#173b4d] p-6 text-white shadow-2xl sm:p-10">
          <div aria-hidden="true" className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-amber-300/35 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-rose-300/20 blur-3xl" />
          <div className="relative z-10">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-300">
              A little more room to think · STLT
            </p>
            <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-6xl">
              Facilitation Scaffolds
            </h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-blue-100 sm:text-xl">
              These are not scripts or checklists. They are invitations—small,
              thoughtful ways to help students feel seen while they make sense
              of the world.
            </p>
            <div className="mt-8 grid max-w-xl grid-cols-3 gap-3">
              {[
                ["03", "Fellows"],
                ["04", "Sections"],
                ["∞", "Possibilities"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm">
                  <p className="text-2xl font-black text-amber-200">{value}</p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.15em] text-blue-200">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </header>

        <div className="mt-6 rounded-3xl border border-amber-200/70 bg-white/85 p-4 shadow-lg backdrop-blur sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-800">To learn more about the scaffolds, click or type below</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {scaffolds.map((scaffold) => (
                  <a
                    key={scaffold.id}
                    href={`#${scaffold.id}`}
                    className="rounded-full border border-amber-200 bg-[#fffaf2] px-4 py-2 text-sm font-bold text-[#173b4d] transition hover:-translate-y-0.5 hover:border-amber-500 hover:bg-amber-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173b4d]"
                  >
                    {scaffold.fellow}
                  </a>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={expandAll} className="rounded-full border border-amber-200 px-3 py-2 text-xs font-bold text-[#173b4d] transition hover:bg-amber-50">
                Expand all
              </button>
              <button type="button" onClick={collapseAll} className="rounded-full border border-amber-200 px-3 py-2 text-xs font-bold text-[#173b4d] transition hover:bg-amber-50">
                Collapse all
              </button>
            </div>
          </div>
          <label className="relative mt-4 block">
            <span className="sr-only">Search scaffold details</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search tools, ideas, or facilitation supports..."
              className="w-full rounded-2xl border border-amber-200 bg-[#fffdf9] px-4 py-3 pl-11 text-sm text-[#173b4d] outline-none transition placeholder:text-slate-400 focus:border-amber-600 focus:ring-4 focus:ring-amber-100"
            />
            <span aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-amber-700">⌕</span>
          </label>
        </div>

        <section className="mt-8 grid gap-8">
          {filteredScaffolds.map((scaffold, index) => (
            <article
              id={scaffold.id}
              key={scaffold.id}
              className="scroll-mt-8 overflow-hidden rounded-4xl border border-amber-200 bg-white/95 shadow-xl transition hover:-translate-y-0.5 hover:shadow-2xl"
            >
              <div className="flex flex-col gap-4 bg-linear-to-r from-[#173b4d] to-[#28566a] p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:p-7">
                <div className="flex items-center gap-4">
                  <Image
                    src={scaffold.image}
                    alt=""
                    width={64}
                    height={64}
                    className="h-16 w-16 rounded-full border-2 border-amber-200 object-cover object-top shadow-lg"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">{scaffold.fellow}</p>
                    <h2 className="mt-2 text-2xl font-black italic sm:text-3xl">{scaffold.title}</h2>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-blue-100">{scaffold.tagline}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleScaffold(scaffold.id)}
                  aria-expanded={openScaffolds.has(scaffold.id)}
                  className="shrink-0 rounded-full border border-white/30 px-4 py-2 text-sm font-bold transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {openScaffolds.has(scaffold.id) ? "Hide details ↑" : "Read scaffold ↓"}
                </button>
              </div>

              {openScaffolds.has(scaffold.id) && <div className="space-y-4 p-6 sm:p-8">
                <ScaffoldSection
                  title="How does it support sense making?"
                  items={scaffold.senseMaking}
                  icon="◎"
                />
                <ScaffoldSection title="Core Tool" items={scaffold.coreTool} icon="✦" />
                <ScaffoldSection
                  title="Facilitation Support"
                  items={scaffold.facilitationSupport}
                  icon="↗"
                />
                {scaffold.example && (
                  <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:p-5">
                    <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-amber-700"><span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-full bg-amber-100 text-base">✎</span>Example</h3>
                    <p className="mt-3 whitespace-pre-line leading-relaxed text-slate-700">
                      {scaffold.example}
                    </p>
                  </div>
                )}
              </div>}
            </article>
          ))}
          {filteredScaffolds.length === 0 && (
            <div className="rounded-3xl border border-dashed border-white/70 bg-white/70 p-10 text-center shadow-lg">
              <p className="text-xl font-bold text-blue-950">No scaffold details found.</p>
              <p className="mt-2 text-slate-600">Try searching for another teaching idea or fellow.</p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
