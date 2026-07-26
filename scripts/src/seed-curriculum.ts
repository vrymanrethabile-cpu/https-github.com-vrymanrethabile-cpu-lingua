import { db, languagesTable, modulesTable, lessonsTable } from "@workspace/db";

const MODULE_TEMPLATES = [
  { title: "Absolute Basics",       description: "Greetings, introductions, and the building blocks of the language", monthNumber: 1, weekNumber: 1,  orderIndex: 1  },
  { title: "Numbers & Time",         description: "Counting, telling time, dates, and basic quantities",                monthNumber: 1, weekNumber: 2,  orderIndex: 2  },
  { title: "Family & People",        description: "Relationships, describing people, and possessives",                  monthNumber: 1, weekNumber: 3,  orderIndex: 3  },
  { title: "Food & Drink",           description: "Ordering food, talking about meals, and restaurant vocabulary",      monthNumber: 1, weekNumber: 4,  orderIndex: 4  },
  { title: "Getting Around",         description: "Directions, transportation, and navigating a city",                  monthNumber: 2, weekNumber: 5,  orderIndex: 5  },
  { title: "Home & Daily Life",      description: "Rooms, furniture, daily routines, and household activities",         monthNumber: 2, weekNumber: 6,  orderIndex: 6  },
  { title: "Shopping & Money",       description: "Prices, shopping conversations, and financial vocabulary",           monthNumber: 2, weekNumber: 7,  orderIndex: 7  },
  { title: "Health & Body",          description: "Body parts, describing symptoms, and medical vocabulary",            monthNumber: 2, weekNumber: 8,  orderIndex: 8  },
  { title: "Work & Study",           description: "Jobs, workplaces, academic vocabulary, and professional phrases",   monthNumber: 3, weekNumber: 9,  orderIndex: 9  },
  { title: "Travel & Culture",       description: "Travel planning, cultural references, and tourism vocabulary",       monthNumber: 3, weekNumber: 10, orderIndex: 10 },
  { title: "Emotions & Opinions",    description: "Expressing feelings, agreeing, disagreeing, and giving opinions",   monthNumber: 3, weekNumber: 11, orderIndex: 11 },
  { title: "Advanced Conversation",  description: "Complex sentences, storytelling, and fluent discussion skills",     monthNumber: 3, weekNumber: 12, orderIndex: 12 },
];

function getLessons(moduleTitle: string, weekNumber: number, languageName: string) {
  return [
    {
      title: `${moduleTitle} Vocabulary`,
      type: "vocabulary",
      orderIndex: 1,
      xpReward: 20,
      estimatedMinutes: 10,
      introduction: `In this lesson you will learn essential vocabulary for ${moduleTitle.toLowerCase()} in ${languageName}. Study each word carefully, then practise with the interactive flashcards.`,
    },
    {
      title: `${moduleTitle} Grammar`,
      type: "grammar",
      orderIndex: 2,
      xpReward: 25,
      estimatedMinutes: 12,
      introduction: `This lesson covers the grammar patterns used when discussing ${moduleTitle.toLowerCase()} in ${languageName}. Pay attention to sentence structure and agreement rules.`,
    },
    {
      title: `${moduleTitle} Conversation`,
      type: "conversation",
      orderIndex: 3,
      xpReward: 20,
      estimatedMinutes: 10,
      introduction: `Practise real dialogue about ${moduleTitle.toLowerCase()} in ${languageName}. Focus on natural phrasing and common expressions you will encounter in everyday situations.`,
    },
    {
      title: `${moduleTitle} Listening`,
      type: "listening",
      orderIndex: 4,
      xpReward: 20,
      estimatedMinutes: 8,
      introduction: `Sharpen your ear for ${languageName} sounds in the context of ${moduleTitle.toLowerCase()}. Listen carefully to pronunciation and rhythm.`,
    },
    {
      title: `Week ${weekNumber} Review`,
      type: "review",
      orderIndex: 5,
      xpReward: 30,
      estimatedMinutes: 15,
      introduction: `Consolidate everything you have learnt this week in ${languageName}. This review combines vocabulary, grammar, and conversation practice to reinforce your memory.`,
    },
  ];
}

async function seedCurriculum() {
  const languages = await db.select().from(languagesTable);
  const existingModules = await db.select({ languageId: modulesTable.languageId }).from(modulesTable);
  const seededIds = new Set(existingModules.map((m) => m.languageId));
  const unseeded = languages.filter((l) => !seededIds.has(l.id));

  console.log(`Seeding curriculum for ${unseeded.length} language(s)...`);

  for (const lang of unseeded) {
    process.stdout.write(`  ${lang.name}... `);
    for (const tpl of MODULE_TEMPLATES) {
      const [mod] = await db
        .insert(modulesTable)
        .values({
          languageId: lang.id,
          title: tpl.title,
          description: tpl.description,
          monthNumber: tpl.monthNumber,
          weekNumber: tpl.weekNumber,
          orderIndex: tpl.orderIndex,
          lessonCount: 5,
          xpReward: 100,
        })
        .returning();

      await db.insert(lessonsTable).values(
        getLessons(tpl.title, tpl.weekNumber, lang.name).map((l) => ({
          moduleId: mod.id,
          ...l,
        }))
      );
    }
    console.log("done");
  }

  console.log(`\nFinished. ${unseeded.length} language(s) seeded.`);
  process.exit(0);
}

seedCurriculum().catch((err) => {
  console.error(err);
  process.exit(1);
});
