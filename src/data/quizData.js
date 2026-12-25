export const depressionQuestions = {
    category: "Depression",
    background: "https://images.unsplash.com/photo-1505765050516-f72dcac9c60e",
    framework: {
      name: "PHQ-9 (Patient Health Questionnaire-9)",
      description: "The PHQ-9 is a widely used tool for assessing the severity of depression. It consists of 9 questions based on the DSM-5 criteria for major depressive disorder.",
      link: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC1495268/", // Link to PHQ-9 documentation
    },
    questions :[    
        {
        text: "Little interest or pleasure in doing things?",
        options: [
            { text: "Not at all", score: 0 },
            { text: "Several days", score: 1 },
            { text: "More than half the days", score: 2 },
            { text: "Nearly every day", score: 3 },
        ],
        },
        {
        text: "Feeling down, depressed, or hopeless?",
        options: [
            { text: "Not at all", score: 0 },
            { text: "Several days", score: 1 },
            { text: "More than half the days", score: 2 },
            { text: "Nearly every day", score: 3 },
        ],
        },
        {
        text: "Trouble falling or staying asleep, or sleeping too much?",
        options: [
            { text: "Not at all", score: 0 },
            { text: "Several days", score: 1 },
            { text: "More than half the days", score: 2 },
            { text: "Nearly every day", score: 3 },
        ],
        },
        {
        text: "Feeling tired or having little energy?",
        options: [
            { text: "Not at all", score: 0 },
            { text: "Several days", score: 1 },
            { text: "More than half the days", score: 2 },
            { text: "Nearly every day", score: 3 },
        ],
        },
        {
        text: "Poor appetite or overeating?",
        options: [
            { text: "Not at all", score: 0 },
            { text: "Several days", score: 1 },
            { text: "More than half the days", score: 2 },
            { text: "Nearly every day", score: 3 },
        ],
        },
        {
        text: "Feeling bad about yourself—or that you are a failure or have let yourself or your family down?",
        options: [
            { text: "Not at all", score: 0 },
            { text: "Several days", score: 1 },
            { text: "More than half the days", score: 2 },
            { text: "Nearly every day", score: 3 },
        ],
        },
        {
        text: "Trouble concentrating on things, such as reading the newspaper or watching television?",
        options: [
            { text: "Not at all", score: 0 },
            { text: "Several days", score: 1 },
            { text: "More than half the days", score: 2 },
            { text: "Nearly every day", score: 3 },
        ],
        },
        {
        text: "Moving or speaking so slowly that other people could have noticed. Or the opposite—being so fidgety or restless that you have been moving around a lot more than usual?",
        options: [
            { text: "Not at all", score: 0 },
            { text: "Several days", score: 1 },
            { text: "More than half the days", score: 2 },
            { text: "Nearly every day", score: 3 },
        ],
        },
        {
        text: "Thoughts that you would be better off dead, or of hurting yourself?",
        options: [
            { text: "Not at all", score: 0 },
            { text: "Several days", score: 1 },
            { text: "More than half the days", score: 2 },
            { text: "Nearly every day", score: 3 },
        ],
        },
    ]
}
export const anxietyQuestions = {
    category: "Anxiety",
    background: "https://images.unsplash.com/photo-1476231682828-37e571bc172f",
    framework: {
      name: "GAD-7 (Generalized Anxiety Disorder-7)",
      description: "The GAD-7 is a validated tool for assessing the severity of anxiety. It consists of 7 questions based on the DSM-5 criteria for generalized anxiety disorder.",
      link: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC1495268/", // Link to GAD-7 documentation
    },
    questions: [
    {
        text: "Feeling nervous, anxious, or on edge?",
        options: [
        { text: "Not at all", score: 0 },
        { text: "Several days", score: 1 },
        { text: "More than half the days", score: 2 },
        { text: "Nearly every day", score: 3 },
        ],
    },
    {
        text: "Not being able to stop or control worrying?",
        options: [
        { text: "Not at all", score: 0 },
        { text: "Several days", score: 1 },
        { text: "More than half the days", score: 2 },
        { text: "Nearly every day", score: 3 },
        ],
    },
    {
        text: "Worrying too much about different things?",
        options: [
        { text: "Not at all", score: 0 },
        { text: "Several days", score: 1 },
        { text: "More than half the days", score: 2 },
        { text: "Nearly every day", score: 3 },
        ],
    },
    {
        text: "Trouble relaxing?",
        options: [
        { text: "Not at all", score: 0 },
        { text: "Several days", score: 1 },
        { text: "More than half the days", score: 2 },
        { text: "Nearly every day", score: 3 },
        ],
    },
    {
        text: "Being so restless that it is hard to sit still?",
        options: [
        { text: "Not at all", score: 0 },
        { text: "Several days", score: 1 },
        { text: "More than half the days", score: 2 },
        { text: "Nearly every day", score: 3 },
        ],
    },
    {
        text: "Becoming easily annoyed or irritable?",
        options: [
        { text: "Not at all", score: 0 },
        { text: "Several days", score: 1 },
        { text: "More than half the days", score: 2 },
        { text: "Nearly every day", score: 3 },
        ],
    },
    {
        text: "Feeling afraid, as if something awful might happen?",
        options: [
        { text: "Not at all", score: 0 },
        { text: "Several days", score: 1 },
        { text: "More than half the days", score: 2 },
        { text: "Nearly every day", score: 3 },
        ],
    },
    ]
}

export const stressQuestions = {
    category: "Stress",
    background: "https://images.unsplash.com/photo-1500099817043-86d46000d58f",
    framework: {
      name: "DASS-21 Stress Subscale",
      description: "The DASS-21 stress subscale is a validated tool for assessing stress levels. It consists of 7 questions designed to measure the severity of stress-related symptoms.",
      link: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC1495268/", // Link to DASS-21 documentation
    },
    questions: [
  {
    text: "I found it hard to wind down?",
    options: [
      { text: "Did not apply to me at all", score: 0 },
      { text: "Applied to me to some degree", score: 1 },
      { text: "Applied to me to a considerable degree", score: 2 },
      { text: "Applied to me very much", score: 3 },
    ],
  },
  {
    text: "I felt that I was using a lot of nervous energy?",
    options: [
      { text: "Did not apply to me at all", score: 0 },
      { text: "Applied to me to some degree", score: 1 },
      { text: "Applied to me to a considerable degree", score: 2 },
      { text: "Applied to me very much", score: 3 },
    ],
  },
  {
    text: "I found myself getting agitated?",
    options: [
      { text: "Did not apply to me at all", score: 0 },
      { text: "Applied to me to some degree", score: 1 },
      { text: "Applied to me to a considerable degree", score: 2 },
      { text: "Applied to me very much", score: 3 },
    ],
  },
  {
    text: "I found it difficult to relax?",
    options: [
      { text: "Did not apply to me at all", score: 0 },
      { text: "Applied to me to some degree", score: 1 },
      { text: "Applied to me to a considerable degree", score: 2 },
      { text: "Applied to me very much", score: 3 },
    ],
  },
  {
    text: "I felt intolerant of anything that kept me from getting on with what I was doing?",
    options: [
      { text: "Did not apply to me at all", score: 0 },
      { text: "Applied to me to some degree", score: 1 },
      { text: "Applied to me to a considerable degree", score: 2 },
      { text: "Applied to me very much", score: 3 },
    ],
  },
  {
    text: "I felt that I was rather touchy?",
    options: [
      { text: "Did not apply to me at all", score: 0 },
      { text: "Applied to me to some degree", score: 1 },
      { text: "Applied to me to a considerable degree", score: 2 },
      { text: "Applied to me very much", score: 3 },
    ],
  },
  {
    text: "I found it hard to calm down after something upset me?",
    options: [
      { text: "Did not apply to me at all", score: 0 },
      { text: "Applied to me to some degree", score: 1 },
      { text: "Applied to me to a considerable degree", score: 2 },
      { text: "Applied to me very much", score: 3 },
    ],
  },
]
}

export const generalQuestions = {
    category: "General",
    background: "https://images.unsplash.com/photo-1709634539435-f9fccaf0fda1",
    framework: {
      name: "General Well-Being Quiz",
      description: "This quiz combines questions from the PHQ-9, GAD-7, and DASS-21 to provide a broad assessment of your mental well-being.",
    },
    questions: [
    {
      text: "Little interest or pleasure in doing things?",
      options: [
        { text: "Not at all", score: 0 },
        { text: "Several days", score: 1 },
        { text: "More than half the days", score: 2 },
        { text: "Nearly every day", score: 3 },
      ],
    },
    {
      text: "Feeling nervous, anxious, or on edge?",
      options: [
        { text: "Not at all", score: 0 },
        { text: "Several days", score: 1 },
        { text: "More than half the days", score: 2 },
        { text: "Nearly every day", score: 3 },
      ],
    },
    {
      text: "Feeling down, depressed, or hopeless?",
      options: [
        { text: "Not at all", score: 0 },
        { text: "Several days", score: 1 },
        { text: "More than half the days", score: 2 },
        { text: "Nearly every day", score: 3 },
      ],
    },
    {
      text: "Not being able to stop or control worrying?",
      options: [
        { text: "Not at all", score: 0 },
        { text: "Several days", score: 1 },
        { text: "More than half the days", score: 2 },
        { text: "Nearly every day", score: 3 },
      ],
    },
    {
      text: "Feeling tired or having little energy?",
      options: [
        { text: "Not at all", score: 0 },
        { text: "Several days", score: 1 },
        { text: "More than half the days", score: 2 },
        { text: "Nearly every day", score: 3 },
      ],
    },
    {
      text: "Trouble relaxing?",
      options: [
        { text: "Not at all", score: 0 },
        { text: "Several days", score: 1 },
        { text: "More than half the days", score: 2 },
        { text: "Nearly every day", score: 3 },
      ],
    },
    {
      text: "Feeling bad about yourself—or that you are a failure or have let yourself or your family down?",
      options: [
        { text: "Not at all", score: 0 },
        { text: "Several days", score: 1 },
        { text: "More than half the days", score: 2 },
        { text: "Nearly every day", score: 3 },
      ],
    },
    {
      text: "Becoming easily annoyed or irritable?",
      options: [
        { text: "Not at all", score: 0 },
        { text: "Several days", score: 1 },
        { text: "More than half the days", score: 2 },
        { text: "Nearly every day", score: 3 },
      ],
    },
    {
      text: "Feeling afraid, as if something awful might happen?",
      options: [
        { text: "Not at all", score: 0 },
        { text: "Several days", score: 1 },
        { text: "More than half the days", score: 2 },
        { text: "Nearly every day", score: 3 },
      ],
    },
  ]
}