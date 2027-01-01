
/*=============== SUPABASE PROJECTS ===============*/

const SUPABASE_URL = "https://nxgewjlaknpcyqhacchh.supabase.co";

const SUPABASE_KEY = "sb_publishable_12Rvaj4VcjKSXZhSZf6qFw_dH_7v3sF";

const supabaseClient = window.supabase.createClient(
   SUPABASE_URL,
   SUPABASE_KEY
);

async function loadPortfolioProjects() {
   const wrapper = document.querySelector('.work__swiper .swiper-wrapper');

   if (!wrapper) return;

   try {
      const { data: projects, error } = await supabaseClient
         .from('projects')
         .select('id, title, description, project_url, image_url')
         .eq('published', true)
         .order('created_at', { ascending: false });

      if (error) throw error;

      wrapper.innerHTML = '';

      projects.forEach((project, index) => {
         if (!project.image_url) return;

         const article = document.createElement('article');
         article.className = 'work__card swiper-slide';

         const link = document.createElement('a');
         link.className = 'work__link';
         link.href = project.project_url || '#';
         link.target = '_blank';
         link.rel = 'noopener noreferrer';

         const img = document.createElement('img');
         img.className = 'work__img';
         img.src = project.image_url;
         img.alt = project.title;
         img.loading = 'lazy';

         const arrow = document.createElement('div');
         arrow.className = 'work__arrow';
         arrow.innerHTML = '<i class="ri-arrow-right-up-line"></i>';

         link.append(img, arrow);

         const data = document.createElement('div');
         data.className = 'work__data';

         const number = document.createElement('span');
         number.className = 'work__number';
         number.textContent = String(index + 1).padStart(2, '0');

         const title = document.createElement('h3');
         title.className = 'work__nane';
         title.textContent = project.title;

         const description = document.createElement('p');
         description.className = 'work__description';
         description.textContent = project.description || '';

         const blob = document.createElement('div');
         blob.className = 'blob-big';

         data.append(number, title, description);
         article.append(link, data, blob);
         wrapper.appendChild(article);
      });

      window.initWorkSwiper?.();

   } catch (error) {
      console.error('Erreur de chargement des projets :', error);
   }
}

loadPortfolioProjects();
