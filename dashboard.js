(() => {
  'use strict';
  const client = window.tasknovaSupabase;
  const status = document.getElementById('dashboard-status');
  const list = document.getElementById('dash-course-list');
  const courseNames = {
    'python-foundations': 'Python Programming Foundations',
    'web-development-basics': 'Web Development Basics',
    'graphic-design-foundations': 'Graphic Design Foundations',
    'digital-marketing-foundations': 'Digital Marketing Foundations',
    'ai-foundations': 'Artificial Intelligence Foundations',
    'data-analysis-foundations': 'Data Analysis Foundations'
  };
  document.getElementById('dash-year').textContent = new Date().getFullYear();

  function showEmpty(message) {
    list.replaceChildren();
    const node = document.createElement('div');
    node.className = 'dash-empty';
    node.textContent = message;
    list.append(node);
  }

  async function loadDashboard() {
    if (!client) {
      document.getElementById('learner-name').textContent = 'Learner.';
      status.textContent = 'Account service is not configured. Follow SUPABASE-SETUP.md to connect a project.';
      showEmpty('Your dashboard is ready for account setup. No account or course data has been collected.');
      return;
    }
    try {
      const { data: { user }, error: authError } = await client.auth.getUser();
      if (authError) throw authError;
      if (!user) {
        status.textContent = 'You are not signed in. Sign in to view your saved progress.';
        showEmpty('No signed-in learner account was found.');
        return;
      }
      const { data: profile, error: profileError } = await client.from('profiles')
        .select('display_name').eq('id', user.id).maybeSingle();
      if (profileError) throw profileError;
      document.getElementById('learner-name').textContent = `${profile?.display_name || 'Learner'}.`;

      const { data: rows, error: progressError } = await client.from('course_progress')
        .select('course_id, completed_lessons, updated_at').eq('user_id', user.id)
        .order('updated_at', { ascending: false });
      if (progressError) throw progressError;
      const validRows = (rows || []).filter(row => courseNames[row.course_id]);
      const lessonTotal = validRows.reduce((sum, row) => sum + (Array.isArray(row.completed_lessons) ? row.completed_lessons.length : 0), 0);
      document.getElementById('dash-active-count').textContent = String(validRows.length);
      document.getElementById('dash-lesson-count').textContent = String(lessonTotal);
      status.textContent = 'Your account is connected. Lesson progress below is synced to your account.';
      if (!validRows.length) {
        showEmpty('No saved lessons yet. Open a free course and mark a lesson complete to see it here.');
        return;
      }
      list.replaceChildren();
      validRows.forEach(row => {
        const done = Array.isArray(row.completed_lessons) ? row.completed_lessons.length : 0;
        const percent = Math.min(100, Math.round((done / 3) * 100));
        const item = document.createElement('article'); item.className = 'dash-course-item';
        const info = document.createElement('div');
        const title = document.createElement('h3'); title.textContent = courseNames[row.course_id];
        const desc = document.createElement('p'); desc.textContent = `${done} of 3 lessons marked complete · ${percent}% lesson progress`;
        info.append(title, desc);
        const link = document.createElement('a'); link.className = 'dash-course-action'; link.href = 'certify.html'; link.textContent = 'Continue learning →';
        const track = document.createElement('div'); track.className = 'dash-course-track';
        const fill = document.createElement('span'); fill.style.width = `${percent}%`; track.append(fill);
        item.append(info, link, track); list.append(item);
      });
    } catch (error) {
      status.textContent = 'We could not load your dashboard. Check the Supabase setup and try again.';
      showEmpty(error.message || 'Dashboard data could not be loaded.');
    }
  }

  document.getElementById('signout-button').addEventListener('click', async () => {
    if (!client) { window.location.assign('account.html'); return; }
    const { error } = await client.auth.signOut();
    if (error) status.textContent = 'Sign out failed. Please try again.';
    else window.location.assign('account.html');
  });
  void loadDashboard();
})();
