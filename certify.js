(() => {
  'use strict';

  const STORAGE_KEY = 'tasknova_certify_progress_v1';
  const PASS_MARK = 4; // 4 out of 5 questions (80%)

  const courses = [
    {
      id: 'python-foundations', title: 'Python Programming Foundations', category: 'Programming', level: 'Beginner', duration: '45–60 min', icon: 'Py', tone: 'blue', summary: 'Understand Python basics, variables, decisions and loops.',
      lessons: [
        { title: 'Meet Python', body: ['Python is a general-purpose programming language used for websites, automation, data work, scientific projects and many other tasks. It is popular partly because its syntax is designed to be readable.', 'A Python program is a set of instructions. The interpreter reads those instructions and runs them. Small programs are a good way to learn one idea at a time.'], example: 'print("Hello, TASKNOVA!")\nprint(2 + 3)', takeaway: 'A program is a set of instructions. print() displays information, and Python can also evaluate expressions.' },
        { title: 'Variables and data types', body: ['A variable is a name that refers to a value. In Python, you can assign a value using the equals sign. You do not need to declare the type separately for a simple variable.', 'Common beginner data types include strings (text), integers (whole numbers), floats (decimal numbers) and booleans (True or False).'], example: 'learner = "Alex"\nlessons_done = 3\nprogress = 0.75\nis_ready = True\n\nprint(learner, lessons_done)', takeaway: 'Choose clear variable names and understand what kind of value each variable stores.' },
        { title: 'Conditions and loops', body: ['A condition lets a program choose what to do. An if statement runs a block only when its condition is true. elif checks another condition, while else handles the remaining case.', 'A loop repeats instructions. A for loop is useful when you want to process each item in a collection or repeat an action a known number of times.'], example: 'score = 82\nif score >= 80:\n    print("Pass")\nelse:\n    print("Keep practising")\n\nfor number in range(3):\n    print(number)', takeaway: 'Use conditions for decisions and loops for repetition. Indentation matters in Python.' }
      ],
      quiz: [
        { q: 'Which Python function displays text in the console?', options: ['show()', 'print()', 'writeLine()', 'echoText()'], answer: 1 },
        { q: 'Which value is a string?', options: ['42', 'True', '"hello"', '3.14'], answer: 2 },
        { q: 'What does an if statement do?', options: ['Repeats forever', 'Makes a decision based on a condition', 'Deletes a variable', 'Creates a website'], answer: 1 },
        { q: 'Which keyword is commonly used to repeat over items?', options: ['for', 'choose', 'repeatable', 'again'], answer: 0 },
        { q: 'Why is indentation important in Python?', options: ['It changes screen size', 'It separates files', 'It defines code blocks', 'It encrypts variables'], answer: 2 }
      ]
    },
    {
      id: 'web-development-basics', title: 'Web Development Basics', category: 'Web & Tech', level: 'Beginner', duration: '45–60 min', icon: '</>', tone: 'mint', summary: 'Learn how HTML, CSS and JavaScript work together on a website.',
      lessons: [
        { title: 'The structure: HTML', body: ['HTML stands for HyperText Markup Language. It describes the structure and meaning of a web page using elements such as headings, paragraphs, links, images and forms.', 'A well-structured page uses semantic elements such as header, nav, main, section and footer. Semantic HTML helps browsers, assistive technology and developers understand the page.'], example: '<main>\n  <h1>Welcome</h1>\n  <p>My first web page.</p>\n  <a href="about.html">About</a>\n</main>', takeaway: 'HTML provides the content and structure of a web page.' },
        { title: 'The presentation: CSS', body: ['CSS stands for Cascading Style Sheets. It controls how HTML content looks: colours, spacing, typography, borders and layout.', 'Selectors target elements. Properties define the styles. Responsive CSS uses flexible layouts and media queries so pages adapt to different screen sizes.'], example: 'h1 {\n  color: rebeccapurple;\n  font-size: 2rem;\n}\n\n.card {\n  padding: 1rem;\n  border-radius: 12px;\n}', takeaway: 'CSS controls presentation. Use responsive layouts so a page works on phones and computers.' },
        { title: 'The interaction: JavaScript', body: ['JavaScript adds behaviour to web pages. It can respond to clicks, validate form input, update page content and communicate with a server.', 'The Document Object Model (DOM) represents the page as objects that JavaScript can read and update. Event listeners allow your code to react to user actions.'], example: 'const button = document.querySelector("button");\nbutton.addEventListener("click", () => {\n  alert("Thanks for clicking!");\n});', takeaway: 'HTML gives a page structure, CSS styles it, and JavaScript adds interaction.' }
      ],
      quiz: [
        { q: 'Which language provides the structure of a web page?', options: ['CSS', 'HTML', 'SQL', 'Python only'], answer: 1 },
        { q: 'What is CSS mainly used for?', options: ['Styling and layout', 'Storing passwords', 'Managing servers', 'Writing database queries'], answer: 0 },
        { q: 'Which language can respond to a button click in the browser?', options: ['HTML alone', 'CSS alone', 'JavaScript', 'Markdown'], answer: 2 },
        { q: 'What does a semantic HTML element help communicate?', options: ['The meaning or role of content', "The user's password", 'The screen brightness', 'The internet speed'], answer: 0 },
        { q: 'What is a responsive layout designed to do?', options: ['Work only on desktop', 'Adapt to different screen sizes', 'Prevent all scrolling', 'Replace HTML'], answer: 1 }
      ]
    },
    {
      id: 'graphic-design-foundations', title: 'Graphic Design Foundations', category: 'Design', level: 'Beginner', duration: '35–50 min', icon: '✳', tone: 'peach', summary: 'Explore visual hierarchy, typography, colour and balanced layouts.',
      lessons: [
        { title: 'Design with hierarchy', body: ['Visual hierarchy helps viewers understand what matters first, second and third. Designers create hierarchy through size, contrast, spacing, placement and weight.', 'A clear design usually has one main message. Supporting details should be easy to find without competing with the most important content.'], example: 'A simple hierarchy:\n1. Main headline — largest\n2. Supporting sentence — medium\n3. Details and action — smaller\n\nUse spacing to group related information.', takeaway: 'Make the most important information easiest to notice.' },
        { title: 'Typography and colour', body: ['Typography is the art of arranging text. A small type system with a few consistent sizes and weights often feels clearer than using many unrelated fonts.', 'Colour can create contrast, indicate meaning and support a brand identity. Check that text has enough contrast against its background so people can read it comfortably.'], example: 'A simple type system:\nHeading: 32 px / bold\nSubheading: 20 px / semibold\nBody: 16 px / regular\nCaption: 12 px / regular', takeaway: 'Use type and colour consistently, and keep readability ahead of decoration.' },
        { title: 'Composition and alignment', body: ['Composition is how visual elements are arranged. Alignment creates order, while spacing and grouping show which items belong together.', 'A grid can help keep margins and columns consistent. Repetition of shapes, spacing and styles makes a multi-page design feel connected.'], example: 'Before exporting a design:\n• Check alignment\n• Keep spacing consistent\n• Make the focal point clear\n• Review contrast and readability', takeaway: 'A consistent layout makes a design easier to scan and understand.' }
      ],
      quiz: [
        { q: 'What is visual hierarchy?', options: ['A file format', 'An arrangement that shows the order of importance', 'A printer setting', 'A colour name'], answer: 1 },
        { q: 'Which choice generally improves text readability?', options: ['Very low contrast', 'Many decorative fonts', 'Clear contrast and consistent type sizes', 'Text over a busy background'], answer: 2 },
        { q: 'What does alignment help create?', options: ['Visual order', 'Sound effects', 'A web server', 'Image compression'], answer: 0 },
        { q: 'Why use a grid?', options: ['To remove all whitespace', 'To keep layout structure consistent', 'To make every item identical size', 'To hide content'], answer: 1 },
        { q: 'What should usually be the clearest element in a design?', options: ['A decorative detail', 'The main message or focal point', 'The smallest caption', 'The page number'], answer: 1 }
      ]
    },
    {
      id: 'digital-marketing-foundations', title: 'Digital Marketing Foundations', category: 'Marketing', level: 'Beginner', duration: '40–55 min', icon: '↗', tone: 'pink', summary: 'Understand audiences, useful content, calls to action and measurement.',
      lessons: [
        { title: 'Know the audience', body: ['Marketing begins with understanding who a product or service is for and what problem it solves. A clear audience description helps teams choose relevant messages and channels.', 'A useful value proposition explains who you help, what need you address and why your offer is worth considering. Avoid promises you cannot prove.'], example: 'Audience: local cafés\nNeed: more people discover the menu\nOffer: clear menu photography and a simple website\nMessage: make the menu easy to find and browse', takeaway: 'Start with a real audience need and a specific, truthful value proposition.' },
        { title: 'Create useful content', body: ['Content marketing uses useful or interesting material to attract and help an audience. Examples include guides, demonstrations, case studies, short videos and answers to common questions.', 'A call to action (CTA) tells people what useful next step they can take, such as viewing a service, reading a guide or requesting information.'], example: 'A simple content path:\nHelpful post → useful page → clear next step\n\nAvoid misleading headlines or fake testimonials.', takeaway: 'Publish content that helps people, then give them a clear next step.' },
        { title: 'Measure and improve', body: ['Analytics help you understand whether an activity is achieving its goal. Choose a metric that matches the goal: relevant page visits, enquiries, completed purchases or returning customers.', 'A large number of views does not automatically mean success. Compare results over time and test one change at a time so you can learn what made a difference.'], example: 'Example campaign measures:\nReach: people who saw the post\nClicks: people who visited the page\nEnquiries: people who asked for details\nConversions: people who completed the goal', takeaway: 'Measure meaningful outcomes, not just attention. Improve using evidence.' }
      ],
      quiz: [
        { q: 'What should a value proposition explain?', options: ['Only the brand colours', 'Who is helped and what need is solved', "A company's Wi-Fi password", 'The number of followers'], answer: 1 },
        { q: 'Which is an example of useful content?', options: ['A practical how-to guide', 'A fake customer review', 'An unrelated pop-up', 'A misleading claim'], answer: 0 },
        { q: 'What is a call to action?', options: ['A clear next step for the audience', 'A typeface', 'A tax document', 'A hosting provider'], answer: 0 },
        { q: 'Why measure campaign results?', options: ['To make reports longer', 'To understand outcomes and improve', 'To guarantee success', 'To avoid customer feedback'], answer: 1 },
        { q: 'Which is usually more meaningful than raw views?', options: ['A random emoji count', 'Completed enquiries or purchases relevant to the goal', 'The length of a caption', 'The number of colours'], answer: 1 }
      ]
    },
    {
      id: 'ai-foundations', title: 'Artificial Intelligence Foundations', category: 'AI & Technology', level: 'Beginner', duration: '40–55 min', icon: '◈', tone: 'purple', summary: 'Learn AI basics, write clearer prompts and check AI-generated output.',
      lessons: [
        { title: 'Understand AI basics', body: ['Artificial intelligence is a broad field involving computer systems that perform tasks associated with human abilities, such as recognising patterns, understanding language or making predictions.', 'Generative AI systems can create content such as text, images or code. Their output can be useful, but it may also contain errors or invented details.'], example: 'A responsible AI workflow:\n1. Define the task\n2. Use an appropriate tool\n3. Review the output\n4. Verify important facts\n5. Take responsibility for the final result', takeaway: 'AI can assist with tasks, but it does not remove the need for human judgement.' },
        { title: 'Write useful prompts', body: ['A prompt is an instruction or request sent to an AI system. Clear prompts usually include the task, relevant context, constraints and the format you want returned.', 'If the first result is not useful, refine the instruction. Give feedback about what is missing rather than assuming a tool knows your unstated goal.'], example: 'Task: Explain a topic\nContext: Beginner learner\nConstraint: Use plain language and one example\nFormat: 3 short sections and a recap', takeaway: 'Specific context and output requirements can make AI responses more useful.' },
        { title: 'Use AI responsibly', body: ['AI-generated answers should be checked, especially when decisions involve health, money, safety, law or important personal information. Confirm important claims using reliable sources.', 'Do not enter passwords, private records or sensitive personal information into tools unless you understand how that data is handled. Respect copyright and disclose AI use when required.'], example: 'Before using AI output, ask:\n• Is it accurate?\n• Can I verify the key claims?\n• Does it expose private information?\n• Do I have permission to use the material?', takeaway: 'Use AI thoughtfully: verify facts, protect privacy and respect other people’s work.' }
      ],
      quiz: [
        { q: 'What is generative AI designed to do?', options: ['Only store files', 'Generate content such as text or images', 'Replace every human decision', 'Guarantee every answer is true'], answer: 1 },
        { q: 'Which prompt is generally clearer?', options: ['Do something', 'Write', 'Explain photosynthesis to a beginner in 3 short steps', 'You know what I mean'], answer: 2 },
        { q: 'Why should important AI-generated facts be checked?', options: ['AI output can contain errors', 'Checking makes the computer faster', 'All AI answers are encrypted', 'It is never necessary'], answer: 0 },
        { q: 'What should you avoid entering into an AI tool without understanding its data practices?', options: ['A general topic', 'A public book title', 'Passwords and sensitive personal records', 'A made-up example'], answer: 2 },
        { q: 'Who is responsible for reviewing and using AI output appropriately?', options: ['The output itself', 'The person using the result', 'A random website', 'Nobody'], answer: 1 }
      ]
    },
    {
      id: 'data-analysis-foundations', title: 'Data Analysis Foundations', category: 'Data', level: 'Beginner', duration: '40–55 min', icon: '▥', tone: 'gold', summary: 'Explore datasets, data quality, summary measures and clear charts.',
      lessons: [
        { title: 'Understand a dataset', body: ['A dataset is an organised collection of information. In a simple table, rows often represent records and columns represent fields or variables.', 'Before analysing data, understand what each column means, what one row represents and how the information was collected. Context helps prevent misleading conclusions.'], example: 'Example table:\nDate       Product      Units\nMonday     Notebook     12\nTuesday    Pen          18\nWednesday  Notebook      9', takeaway: 'Understand the meaning and source of the data before trying to interpret it.' },
        { title: 'Clean and check data', body: ['Data cleaning involves finding and handling issues such as missing values, duplicate rows, inconsistent labels and impossible values.', 'Do not silently change information. Record important cleaning decisions so another person can understand what was changed and why.'], example: 'A basic data-quality check:\n• Are dates in one format?\n• Are categories consistent?\n• Are there duplicate records?\n• Are missing values understood?\n• Are numbers within plausible ranges?', takeaway: 'Good analysis depends on data that is understood, checked and prepared carefully.' },
        { title: 'Summarise and communicate', body: ['Summary measures such as totals, averages, medians and counts can help describe a dataset. Choose a measure that makes sense for the question and watch for unusually large or small values.', 'Charts should make a comparison or pattern easier to understand. Label axes, include units and use a chart type that fits the data. A chart should not distort the message.'], example: 'Pick a chart for the question:\nBar chart — compare categories\nLine chart — show change over time\nHistogram — view a numeric distribution\nTable — show exact values', takeaway: 'A useful analysis answers a clear question and communicates results honestly.' }
      ],
      quiz: [
        { q: 'In a typical table, what does a row often represent?', options: ['A record or observation', 'A font style', 'A chart title', 'A password'], answer: 0 },
        { q: 'Which is a common data-quality issue?', options: ['Consistent labels', 'Duplicate records', 'Clear column names', 'Documented sources'], answer: 1 },
        { q: 'Why should cleaning decisions be recorded?', options: ['To hide changes', 'So the process can be understood and reviewed', 'To remove all context', 'To increase file size'], answer: 1 },
        { q: 'Which chart is often useful for showing change over time?', options: ['Line chart', 'Decorative word cloud', 'Pie chart with many slices', 'Unlabelled diagram'], answer: 0 },
        { q: 'What should a good chart include when relevant?', options: ['Unexplained colours only', 'Clear labels and units', 'Hidden axes', 'Unsupported conclusions'], answer: 1 }
      ]
    }
  ];

  const courseGrid = document.getElementById('course-grid');
  const searchInput = document.getElementById('course-search');
  const emptyState = document.getElementById('course-empty');
  const courseCount = document.getElementById('course-count');
  const workspace = document.getElementById('learning-workspace');
  const lessonList = document.getElementById('lesson-list');
  const lessonContent = document.getElementById('lesson-content');
  const modal = document.getElementById('cert-modal');
  const toast = document.getElementById('cert-toast');
  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.getElementById('certify-nav');

  let progress = loadProgress();
  let currentCourseId = null;
  let activeLessonIndex = 0;
  let toastTimer = null;
  let previousFocus = null;

  function emptyProgress() { return { completed: {}, passed: {}, scores: {} }; }

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (!saved || typeof saved !== 'object') return emptyProgress();
      return {
        completed: saved.completed && typeof saved.completed === 'object' ? saved.completed : {},
        passed: saved.passed && typeof saved.passed === 'object' ? saved.passed : {},
        scores: saved.scores && typeof saved.scores === 'object' ? saved.scores : {}
      };
    } catch (_) { return emptyProgress(); }
  }

  function saveProgress() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); }
    catch (_) { showToast('Progress could not be saved in this browser.'); }
    const course = currentCourse();
    if (course) void syncCourseProgressToCloud(course.id);
  }

  function setSyncStatus(message, state = '') {
    const node = document.getElementById('cert-sync-status');
    if (!node) return;
    node.textContent = message;
    node.dataset.state = state;
  }

  async function syncCourseProgressToCloud(courseId) {
    const client = window.tasknovaSupabase;
    if (!client) return;
    try {
      const { data: { user }, error: userError } = await client.auth.getUser();
      if (userError) throw userError;
      if (!user) {
        setSyncStatus('Progress is saved on this device. Sign in to sync it across devices.');
        return;
      }
      const { error } = await client.from('course_progress').upsert({
        user_id: user.id,
        course_id: courseId,
        completed_lessons: completedFor(courses.find(item => item.id === courseId)),
        updated_at: new Date().toISOString()
      }, { onConflict: 'user_id,course_id' });
      if (error) throw error;
      setSyncStatus('Your lesson progress is synced to your TASKNOVA account.', 'success');
    } catch (error) {
      setSyncStatus('Cloud sync could not complete. Your local progress is still saved on this device.', 'error');
    }
  }

  async function syncAllProgressFromCloud() {
    const client = window.tasknovaSupabase;
    if (!client) {
      setSyncStatus('Progress is stored on this device in preview mode. Account sync is not configured yet.');
      return;
    }
    try {
      const { data: { user }, error: userError } = await client.auth.getUser();
      if (userError) throw userError;
      if (!user) {
        setSyncStatus('Progress is saved on this device. Sign in to sync it across devices.');
        return;
      }
      const { data, error } = await client.from('course_progress')
        .select('course_id, completed_lessons')
        .eq('user_id', user.id);
      if (error) throw error;
      (data || []).forEach(row => {
        if (!courses.some(course => course.id === row.course_id)) return;
        const local = completedFor({ id: row.course_id });
        const remote = Array.isArray(row.completed_lessons) ? row.completed_lessons : [];
        progress.completed[row.course_id] = [...new Set([...local, ...remote])]
          .filter(index => Number.isInteger(index) && index >= 0 && index <= 2)
          .sort((a, b) => a - b);
      });
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch (_) { /* cloud remains available */ }
      // Merge any previously local lesson marks into the signed-in learner's cloud record.
      const pendingRows = courses
        .filter(course => completedFor(course).length > 0)
        .map(course => ({
          user_id: user.id,
          course_id: course.id,
          completed_lessons: completedFor(course),
          updated_at: new Date().toISOString()
        }));
      if (pendingRows.length) {
        const { error: mergeError } = await client.from('course_progress')
          .upsert(pendingRows, { onConflict: 'user_id,course_id' });
        if (mergeError) throw mergeError;
      }
      renderCourses();
      setSyncStatus('Your lesson progress is synced to your TASKNOVA account.', 'success');
    } catch (error) {
      setSyncStatus('We could not load cloud progress. Check your connection and account setup.', 'error');
    }
  }

  function completedFor(course) {
    const value = progress.completed[course.id];
    return Array.isArray(value) ? value : [];
  }

  function coursePercent(course) {
    const lessons = completedFor(course).length;
    const assessment = progress.passed[course.id] ? 15 : 0;
    return Math.min(100, Math.round((lessons / course.lessons.length) * 85 + assessment));
  }

  function renderCourses() {
    const term = searchInput.value.trim().toLowerCase();
    const filtered = courses.filter(course => `${course.title} ${course.category} ${course.summary}`.toLowerCase().includes(term));
    courseGrid.replaceChildren();
    filtered.forEach(course => {
      const percent = coursePercent(course);
      const done = Boolean(progress.passed[course.id]);
      const completed = completedFor(course).length;
      const card = document.createElement('article');
      card.className = 'cert-course-card';
      card.dataset.tone = course.tone;

      const top = document.createElement('div');
      top.className = 'cert-course-card-top';
      const icon = document.createElement('div');
      icon.className = 'cert-course-icon';
      icon.textContent = course.icon;
      const tag = document.createElement('span');
      tag.className = 'cert-course-tag';
      tag.textContent = course.category.toUpperCase();
      top.append(icon, tag);

      const title = document.createElement('h3'); title.textContent = course.title;
      const summary = document.createElement('p'); summary.textContent = course.summary;
      const meta = document.createElement('div'); meta.className = 'cert-course-meta';
      meta.textContent = `${course.level.toUpperCase()}  ·  ${course.duration.toUpperCase()}  ·  3 LESSONS`;
      const track = document.createElement('div'); track.className = 'cert-course-progress';
      const fill = document.createElement('span'); fill.style.width = `${percent}%`; track.append(fill);
      const progressText = document.createElement('div'); progressText.className = 'cert-course-meta';
      progressText.textContent = done ? 'ASSESSMENT PASSED' : `${completed} / ${course.lessons.length} LESSONS COMPLETE`;
      const button = document.createElement('button');
      button.className = `button ${done ? 'course-done' : 'button-primary'}`;
      button.type = 'button'; button.dataset.startCourse = course.id;
      button.textContent = done ? 'Review course ✓' : completed ? 'Continue course →' : 'Start learning →';
      card.append(top, title, summary, meta, track, progressText, button);
      courseGrid.append(card);
    });
    courseCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'learning path' : 'learning paths'}`;
    emptyState.hidden = filtered.length !== 0;
  }

  function currentCourse() { return courses.find(course => course.id === currentCourseId) || null; }

  function renderWorkspace() {
    const course = currentCourse();
    if (!course) return;
    const completed = completedFor(course);
    const passed = Boolean(progress.passed[course.id]);
    const percent = coursePercent(course);
    document.getElementById('workspace-title').textContent = course.title;
    document.getElementById('workspace-subtitle').textContent = `${course.category} · ${course.level} · ${course.duration}`;
    document.getElementById('progress-label').textContent = `${percent}%`;
    document.getElementById('progress-bar').style.width = `${percent}%`;
    document.getElementById('lesson-count-label').textContent = `${completed.length} of ${course.lessons.length} lessons complete`;

    lessonList.replaceChildren();
    course.lessons.forEach((lesson, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `cert-lesson-item${activeLessonIndex === index ? ' active' : ''}${completed.includes(index) ? ' completed' : ''}`;
      button.dataset.lessonIndex = String(index);
      const check = document.createElement('span'); check.className = 'lesson-check'; check.textContent = completed.includes(index) ? '✓' : String(index + 1);
      const title = document.createElement('span'); title.textContent = lesson.title;
      button.append(check, title);
      lessonList.append(button);
    });

    const lock = document.getElementById('assessment-lock');
    lock.classList.toggle('unlocked', completed.length === course.lessons.length);
    lock.replaceChildren();
    const icon = document.createElement('span'); icon.textContent = passed ? '✓' : '◈';
    const details = document.createElement('div');
    const title = document.createElement('b'); title.textContent = passed ? 'Assessment passed' : 'Final assessment';
    const subtitle = document.createElement('small'); subtitle.textContent = passed ? `Best result: ${progress.scores[course.id] ?? 80}%` : completed.length === course.lessons.length ? 'Unlocked — ready when you are' : 'Complete all lessons to unlock';
    details.append(title, subtitle); lock.append(icon, details);
    if (completed.length === course.lessons.length) {
      const quizButton = document.createElement('button');
      quizButton.type = 'button'; quizButton.className = 'button button-primary'; quizButton.textContent = passed ? 'View assessment result' : 'Start assessment';
      quizButton.style.width = '100%'; quizButton.style.marginTop = '10px'; quizButton.dataset.startAssessment = 'true';
      lock.append(quizButton);
    }
    renderLesson();
  }

  function renderLesson() {
    const course = currentCourse();
    if (!course) return;
    const lesson = course.lessons[activeLessonIndex];
    lessonContent.replaceChildren();
    const kicker = document.createElement('div'); kicker.className = 'lesson-content-kicker'; kicker.textContent = `LESSON ${activeLessonIndex + 1} / ${course.lessons.length}`;
    const heading = document.createElement('h3'); heading.textContent = lesson.title;
    lessonContent.append(kicker, heading);
    lesson.body.forEach(text => { const p = document.createElement('p'); p.textContent = text; lessonContent.append(p); });
    const example = document.createElement('pre'); example.className = 'lesson-example'; example.textContent = lesson.example; lessonContent.append(example);
    const takeaway = document.createElement('div'); takeaway.className = 'lesson-takeaway'; takeaway.textContent = `KEY TAKEAWAY  ·  ${lesson.takeaway}`; lessonContent.append(takeaway);
    const actions = document.createElement('div'); actions.className = 'lesson-actions';
    const completed = completedFor(course).includes(activeLessonIndex);
    const status = document.createElement('span'); status.className = 'lesson-complete-note'; status.textContent = completed ? '✓ Lesson completed' : 'Mark this lesson complete when you finish it.';
    const button = document.createElement('button'); button.type = 'button'; button.className = `button ${completed ? 'button-outline' : 'button-primary'}`;
    button.dataset.completeLesson = 'true'; button.textContent = completed ? (activeLessonIndex < course.lessons.length - 1 ? 'Next lesson →' : 'Review assessment ↓') : 'Mark lesson complete ✓';
    actions.append(status, button); lessonContent.append(actions);
  }

  function renderQuiz() {
    const course = currentCourse();
    if (!course) return;
    lessonContent.replaceChildren();
    const kicker = document.createElement('div'); kicker.className = 'lesson-content-kicker'; kicker.textContent = 'FINAL ASSESSMENT / 5 QUESTIONS';
    const heading = document.createElement('h3'); heading.textContent = 'Show what you have learned.';
    const intro = document.createElement('p'); intro.textContent = 'Choose one answer for each question. You need at least 4 correct answers (80%) to pass. You can retake the assessment if needed.';
    const form = document.createElement('form'); form.className = 'cert-quiz-form'; form.id = 'cert-quiz-form';
    course.quiz.forEach((question, qIndex) => {
      const fieldset = document.createElement('fieldset'); fieldset.className = 'cert-quiz-question';
      const legend = document.createElement('legend'); legend.textContent = `${qIndex + 1}. ${question.q}`; fieldset.append(legend);
      const options = document.createElement('div'); options.className = 'cert-quiz-options';
      question.options.forEach((option, optionIndex) => {
        const label = document.createElement('label');
        const input = document.createElement('input'); input.type = 'radio'; input.name = `q${qIndex}`; input.value = String(optionIndex); input.required = true;
        const text = document.createElement('span'); text.textContent = option;
        label.append(input, text); options.append(label);
      });
      fieldset.append(options); form.append(fieldset);
    });
    const submit = document.createElement('button'); submit.type = 'submit'; submit.className = 'button button-primary cert-quiz-submit'; submit.textContent = 'Submit assessment →'; form.append(submit);
    lessonContent.append(kicker, heading, intro, form);
    form.addEventListener('submit', event => {
      event.preventDefault();
      const values = new FormData(form);
      let score = 0;
      course.quiz.forEach((question, index) => { if (Number(values.get(`q${index}`)) === question.answer) score += 1; });
      const percent = Math.round((score / course.quiz.length) * 100);
      const passed = score >= PASS_MARK;
      if (passed) {
        progress.passed[course.id] = true;
        progress.scores[course.id] = percent;
        saveProgress();
        renderCourses();
      }
      renderAssessmentResult(score, percent, passed);
      renderWorkspaceProgressOnly();
    });
  }

  function renderAssessmentResult(score, percent, passed) {
    const old = lessonContent.querySelector('.cert-result, .cert-eligible-card');
    if (old) old.remove();
    const result = document.createElement('div'); result.className = `cert-result${passed ? '' : ' fail'}`;
    const title = document.createElement('b'); title.textContent = passed ? `Passed — ${score}/5 correct (${percent}%)` : `Not quite — ${score}/5 correct (${percent}%)`;
    const description = document.createElement('p'); description.textContent = passed ? 'You met the assessment standard for this course. You may review your answers or move to the certificate information below.' : 'You need 4 correct answers to pass. Review the lessons and try again when you are ready.';
    result.append(title, description); lessonContent.append(result);
    if (passed) {
      const eligible = document.createElement('div'); eligible.className = 'cert-eligible-card';
      const label = document.createElement('div'); label.className = 'eyebrow'; label.textContent = 'ASSESSMENT REQUIREMENT MET';
      const heading = document.createElement('h4'); heading.textContent = 'You are eligible to request this certificate.';
      const text = document.createElement('p'); text.textContent = 'The proposed one-time certificate issuance fee is:';
      const price = document.createElement('div'); price.className = 'cert-eligible-price'; price.textContent = '$20 '; const currency = document.createElement('span'); currency.textContent = 'USD'; price.append(currency);
      const button = document.createElement('button'); button.type = 'button'; button.className = 'button'; button.dataset.requestCertificate = 'true'; button.textContent = 'Continue to certificate request →';
      const note = document.createElement('small'); note.textContent = 'Checkout is not connected in this preview. No payment will be taken and no certificate will be issued here.';
      eligible.append(label, heading, text, price, button, note); lessonContent.append(eligible);
    }
  }

  function renderWorkspaceProgressOnly() {
    const course = currentCourse();
    if (!course) return;
    const percent = coursePercent(course);
    document.getElementById('progress-label').textContent = `${percent}%`;
    document.getElementById('progress-bar').style.width = `${percent}%`;
    const lock = document.getElementById('assessment-lock');
    lock.classList.add('unlocked');
    const small = lock.querySelector('small');
    if (small) small.textContent = `Best result: ${progress.scores[course.id]}%`;
    const card = courseGrid.querySelector(`[data-start-course="${course.id}"]`);
    if (card) { card.textContent = 'Review course ✓'; card.classList.remove('button-primary'); card.classList.add('course-done'); }
  }

  function openCourse(courseId) {
    const course = courses.find(item => item.id === courseId);
    if (!course) return;
    currentCourseId = courseId;
    const done = completedFor(course);
    const firstIncomplete = course.lessons.findIndex((_, index) => !done.includes(index));
    activeLessonIndex = firstIncomplete === -1 ? 0 : firstIncomplete;
    workspace.hidden = false;
    renderWorkspace();
    workspace.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function completeLesson() {
    const course = currentCourse();
    if (!course) return;
    const done = completedFor(course);
    if (!done.includes(activeLessonIndex)) {
      progress.completed[course.id] = [...done, activeLessonIndex].sort((a, b) => a - b);
      saveProgress();
      showToast('Lesson marked complete. Nice work!');
      renderCourses();
      const next = course.lessons.findIndex((_, index) => !completedFor(course).includes(index));
      if (next >= 0) activeLessonIndex = next;
      renderWorkspace();
      return;
    }
    if (activeLessonIndex < course.lessons.length - 1) {
      activeLessonIndex += 1; renderWorkspace();
    } else if (completedFor(course).length === course.lessons.length) {
      renderQuiz();
    }
  }

  function openModal() {
    previousFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modal.querySelector('.cert-modal-close').focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2600);
  }

  courseGrid.addEventListener('click', event => {
    const button = event.target.closest('[data-start-course]');
    if (button) openCourse(button.dataset.startCourse);
  });
  lessonList.addEventListener('click', event => {
    const button = event.target.closest('[data-lesson-index]');
    if (!button) return;
    activeLessonIndex = Number(button.dataset.lessonIndex);
    renderWorkspace();
  });
  lessonContent.addEventListener('click', event => {
    if (event.target.closest('[data-complete-lesson]')) completeLesson();
    if (event.target.closest('[data-start-assessment]')) renderQuiz();
    if (event.target.closest('[data-request-certificate]')) openModal();
  });
  workspace.addEventListener('click', event => {
    if (event.target.closest('[data-start-assessment]')) renderQuiz();
  });
  document.getElementById('close-course').addEventListener('click', () => {
    workspace.hidden = true;
    currentCourseId = null;
    document.getElementById('courses').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  searchInput.addEventListener('input', renderCourses);
  modal.querySelector('.cert-modal-close').addEventListener('click', closeModal);
  document.getElementById('cert-modal-done').addEventListener('click', closeModal);
  modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !modal.hidden) closeModal(); });
  menuToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    mainNav.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  }));

  document.getElementById('cert-year').textContent = new Date().getFullYear();
  renderCourses();
  void syncAllProgressFromCloud();
})();
