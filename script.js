// Дані (Використання const для константи)
const articles = [
  {
    id: 1,
    title: "Історія Dior: Новий Погляд (New Look)",
    author: "Ялижко Анісія",
    date: "2025-11-30",
    category: "Дизайн",
    tags: ["Дизайн", "Dior", "Історія", "Франція"],
    content: "Аналіз революційної колекції Крістіана Діора 1947 року та її вплив на повоєнну моду і сучасний силует.",
  },
  {
    id: 2,
    title: "Max Mara: Культове Пальто '101801'",
    author: "Ялижко Анісія",
    date: "2025-11-28",
    category: "Бренди",
    tags: ["Класика", "MaxMara", "Італія"],
    content: "Як пальто Max Mara '101801' стало вічною класикою і символом стриманої елегантності без зайвих логотипів.",
  },
  {
    id: 3,
    title: "Тиждень моди: Залаштунки PFW SS26",
    author: "Ялижко Анісія",
    date: "2025-11-25",
    category: "Моделінг",
    tags: ["Тиджень моди", "Моделінг", "Залаштунки", "Франція"],
    content: "Ексклюзивні інсайди про підготовку до показу Shiatzy Chen SS26 та роботу на подіумі, мої враження.",
  },
  {
    id: 4,
    title: "Семантика у fashion-блозі: Навіщо HTML-теги?",
    author: "Ялижко Анісія",
    date: "2025-11-20",
    category: "Технології",
    tags: ["HTML", "Технології", "SEO", "Кодування"],
    content: "Зв'язок між чистим HTML-кодом та якістю відображення модних фотографій для пошукових систем та доступності.",
  },
];

// Елементи DOM (Використання const для DOM-елементів)
const postsContainer = document.querySelector("#blog-posts");
const counterEl = document.querySelector("#counter");
const toolbar = document.querySelector("#toolbar");
const btnAll = document.querySelector("#btnAll");
const searchInput = document.querySelector("#searchTitle");
const searchBtn = document.querySelector("#searchBtn");


// Стрілкова функція для рендерингу поста (Використання шаблонних рядків та деструктуризації)
const renderArticle = ({ title, author, date, category, tags = [], content }) => { //Деструктуризація об'єкта
  // Перетворення дати у зручний формат
  const formattedDate = new Date(date).toLocaleDateString("uk-UA", { day: 'numeric', month: 'long', year: 'numeric' });
  
  // Використання шаблонних рядків (Template literals) для HTML
  return ` 
    <article class="post" data-category="${category}">
      <h3>${title}</h3>
      <p class="meta">
        Автор: <b>${author}</b> | Категорія: <i>${category}</i> |
        ${formattedDate}
      </p>
      <p>${content}</p>
      <div class="tags">
        ${tags.map(t => `<span class="tag">#${t}</span>`).join("")} 
      </div>
    </article>
  `;
};

// Функція для рендерингу всього списку (Використання map)
const renderAll = (list = articles) => { // Параметр за замовчуванням
  // Метод map() створює масив HTML-рядків, які потім об'єднуються .join("")
  postsContainer.innerHTML = list.map(renderArticle).join(""); 
  
  // Оновлення лічильника (Лічильник статей)
  counterEl.textContent = `Кількість статей: ${list.length} шт.`;
};

// Фільтрація (Використання filter)
const filterByCategory = (category) =>  
  // Метод filter() повертає новий масив, що відповідає умові
  articles.filter(a => a.category.toLowerCase() === category.toLowerCase());


// Пошук конкретної статті (Використання find)
const findByTitle = (query) =>  
  // Метод find() повертає перший об'єкт, що відповідає умові
  articles.find(a => a.title.toLowerCase().includes(query.toLowerCase()));


// Динамічне створення кнопок категорій
const getCategories = () =>  
  // Використання Set для унікальних значень та map для витягування категорій
  Array.from(new Set(articles.map(a => a.category))).sort();

const renderCategoryButtons = () => {
  const cats = getCategories();
  cats.forEach(cat => {
    // let використовується для змінних у межах циклу
    let btn = document.createElement("button"); 
    btn.className = "btn";
    btn.textContent = cat;
    btn.dataset.filter = cat;
    btn.setAttribute("aria-pressed", "false");
    
    // Вставляємо після кнопки "Усі"
    btnAll.insertAdjacentElement("afterend", btn);
  });
};

//Обробка подій (Фільтрація - делегування)
toolbar.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn");
  if (!btn) return;
  
  // Скидаємо активні стани
  let letCategory = ''; 
  toolbar.querySelectorAll(".btn[aria-pressed]").forEach(b => b.setAttribute("aria-pressed", "false"));

  if (btn.id === "btnAll") {
    btn.setAttribute("aria-pressed", "true");
    renderAll(articles);
    return;
  }
  
  if (btn.dataset.filter) {
    btn.setAttribute("aria-pressed", "true");
    letCategory = btn.dataset.filter;
    const list = filterByCategory(letCategory);
    renderAll(list);
  }
});

// Обробка подій (Пошук)
const doFind = () => {
  const q = (searchInput.value || "").trim();
  if (!q) {
    // Якщо поле пошуку пусте, повертаємо всі статті
    renderAll(articles); 
    return;
  }
  
  const found = findByTitle(q); //Використання find()
  
  if (found) {
    // Якщо знайдено, рендеримо список, що містить ТІЛЬКИ знайдену статтю
    renderAll([found]); 
    console.log("Знайдено статтю:", found.title); 
  } else {
    // Якщо нічого не знайдено
    postsContainer.innerHTML = `<p style="text-align:center; padding: 20px;">На жаль, нічого не знайдено за запитом: <b>${q}</b></p>`;
    counterEl.textContent = `Кількість статей: 0 шт.`;
    console.log("Нічого не знайдено за запитом:", q);
  }
  
  // Додатково: скидаємо стан кнопок фільтра
  toolbar.querySelectorAll(".btn[aria-pressed]").forEach(b => b.setAttribute("aria-pressed", "false"));
  btnAll.setAttribute("aria-pressed", "false"); 
};

searchBtn.addEventListener("click", doFind);