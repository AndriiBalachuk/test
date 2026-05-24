// // console.log(typeof "javaScript");
// // console.log(typeof 42);
// // console.log(typeof false);
// // console.log(typeof null);
// // console.log(typeof undefined);
// // console.log(typeof [1, 2, 3]);

// const { createElement } = require("react");

// // let price = Number(prompt("write price"));
// // let discount = Number(prompt("write discount"));

// // let calcPrice = (price, discount = 0) => {
// //   if (discount == 0) {
// //     return price;
// //   } else {
// //     return price - (price * discount) / 100;
// //   }
// // };
// // console.log(calcPrice(price, discount));
// // let age = Number(prompt("write age"));
// // function isAdult(age) {
// //   if (age >= 18) {
// //     return true;
// //   } else {
// //     return false;
// //   }
// // }
// // console.log(isAdult(age));
// const products = [
//   { name: "Ноутбук", price: 30000, inStock: true },
//   { name: "Мишка", price: 500, inStock: false },
//   { name: "Монітор", price: 12000, inStock: true },
//   { name: "Клавіатура", price: 1500, inStock: true },
//   { name: "Навушники", price: 3000, inStock: false },
// ];

// products.forEach((i) => console.log(i.name));

// let newAr = products.filter((i) => i.inStock == true);
// console.log(newAr);

// let newAr2 = products.map((i) => i.price * 0.1 + i.price);
// console.log(newAr2);

// console.log(products.find((i) => i.price < 1000));

// console.log(products.some((i) => i.inStock == false));

// let discount = +prompt("write discount");
// function getSaleProducts(products, discount = 0) {
//   let saleProd = products.filter(
//     (i) => discount != 0 && discount > 0 && i.inStock,
//   );

//   return saleProd.map((i) => {
//     return { ...i, price: i.price - (i.price * discount) / 100 };
//   });
// }
// console.log(getSaleProducts(products, discount));

//1
// const users = [
//   { name: "Олег", age: 17, city: "Київ", scores: [85, 92, 78] },
//   { name: "Іван", age: 22, city: "Львів", scores: [90, 88, 95] },
//   { name: "Марія", age: 15, city: "Київ", scores: [70, 75, 80] },
//   { name: "Аня", age: 25, city: "Одеса", scores: [95, 98, 100] },
//   { name: "Дмитро", age: 19, city: "Львів", scores: [60, 65, 55] },
// ];

// users.forEach(({ name, age, city }) => {
//   console.log(`${name}, ${age} років, місто: ${city} `);
// });
// //2 я уже так і зробив у першому завданні але не зрозумів як можна простіше зробити типу без структиризації

// //3
// let adult = users.filter(({ age, city }) => age >= 18 && city === "Львів");
// console.log(adult);

//4

// users.map((i) => {
//   return (i.avgScore =
//     i.scores.reduce((sum, n) => sum + n, 0) / i.scores.length);
// });

// console.log(users);

// //5
// let maxScore = 0;
// let bestName = "";
// users.forEach(({ name, avgScore }) => {
//   if (avgScore > maxScore) ((bestName = name), (maxScore = avgScore));
// });
// console.log(`Найкращий студент: ${bestName} - ${maxScore.toFixed(2)} балів `);

//4 день
// const users = [
//   { name: "Олег", age: 17, scores: [80, 90, 70] },
//   { name: "Іван", age: 22, scores: [95, 88, 92] },
// ];

// users.forEach(({ name, age, scores }) => {
//   console.log(`Name: ${name}, age: ${age}, scores: ${scores}`);
// });

// const avg =
//   users[1].scores.reduce((sum, n) => sum + n, 0) / users[1].scores.length;
// console.log(avg.toFixed(2));

//1
// document.querySelector("#task-list").addEventListener("click", (event) => {
//   const item = event.target.closest(".task");
//   if (!item) return;
//   item.classList.toggle("done");
// });
// //2

// function addTask() {
//   const value = document.querySelector("#new-task");
//   if (value.value === "") return;
//   const li = document.createElement("li");
//   li.classList.add("task");
//   li.textContent = value.value;
//   document.querySelector("#task-list").append(li);
//   value.value = "";
// }
// document.querySelector("#add-btn").addEventListener("click", addTask);
// //3
// document.querySelector("#clear-btn").addEventListener("click", (event) => {
//   document.querySelectorAll(".task.done").forEach((i) => {
//     i.remove();
//   });
// });
// //4
// document.querySelector("#new-task").addEventListener("keydown", (event) => {
//   if (event.key !== "Enter") return;
//   addTask();
// });

//day 5

// const products = [
//   { name: "Ноутбук", price: 30000, category: "tech", inStock: true },
//   { name: "Футболка", price: 500, category: "clothes", inStock: true },
//   { name: "Телефон", price: 15000, category: "tech", inStock: false },
//   { name: "Кросівки", price: 2500, category: "sport", inStock: true },
//   { name: "Монітор", price: 12000, category: "tech", inStock: true },
//   { name: "Джинси", price: 1200, category: "clothes", inStock: false },
//   { name: "Гантелі", price: 800, category: "sport", inStock: true },
//   { name: "Клавіатура", price: 1500, category: "tech", inStock: true },
// ];

// function renderProducts(list) {
//   document.querySelector("#products").innerHTML = "";
//   list.forEach((i, index) => {
//     const div = document.createElement("div");
//     const h3 = document.createElement("h3");
//     h3.textContent = i.name;
//     const p1 = document.createElement("p");
//     p1.textContent = `${i.price} грн`;
//     const p2 = document.createElement("p");
//     p2.textContent = i.inStock ? "В наявності" : "Немає в наявності";
//     div.classList.add("card");
//     div.append(h3);
//     div.append(p1);
//     div.append(p2);
//     document.querySelector(".products").append(div);

//     setTimeout(() => {
//       div.classList.add("active");
//     }, index * 200);
//   });
// }
// renderProducts(products);

// function filters(products) {
//   const inp = document.querySelector("#search");

//   // Слухач на фільтри — як був
//   document.querySelector(".filters").addEventListener("click", (event) => {
//     const item = event.target.closest(".filter-btn");
//     if (!item) return;
//     document
//       .querySelectorAll(".filter-btn")
//       .forEach((btn) => btn.classList.remove("active"));
//     item.classList.add("active");
//     renderByCurrentState();
//   });

//   // Слухач на пошук — окремо
//   inp.addEventListener("input", () => {
//     renderByCurrentState();
//   });

//   // Окрема функція яка читає активну категорію і текст пошуку
//   function renderByCurrentState() {
//     const activeBtn = document.querySelector(".filter-btn.active");
//     const data_c = activeBtn.getAttribute("data-category");
//     const query = inp.value.toLowerCase();

//     switch (data_c) {
//       case "all":
//         renderProducts(
//           products.filter(({ name }) => name.toLowerCase().includes(query)),
//         );
//         break;
//       case "tech":
//         renderProducts(
//           products.filter(
//             ({ category, name }) =>
//               category === "tech" && name.toLowerCase().includes(query),
//           ),
//         );
//         break;
//       case "clothes":
//         renderProducts(
//           products.filter(
//             ({ category, name }) =>
//               category === "clothes" && name.toLowerCase().includes(query),
//           ),
//         );
//         break;
//       case "sport":
//         renderProducts(
//           products.filter(
//             ({ category, name }) =>
//               category === "sport" && name.toLowerCase().includes(query),
//           ),
//         );
//         break;
//     }
//   }
// }
// filters(products);

// async function getPosts() {
//   const loading = document.querySelector("#loading");
//   try {
//     loading.style.display = "block";
//     const response = await fetch("https://jsonplaceholder.typicode.com/posts");
//     const data = await response.json();
//     console.log(data.slice(0, 5));

//     data.forEach(({ title, body }) => {
//       const div = document.createElement("div");
//       const h3 = document.createElement("h3");
//       const p = document.createElement("p");
//       h3.textContent = title;
//       p.textContent = body;
//       div.classList.add("card");
//       div.append(h3);
//       div.append(p);
//       document.querySelector("#posts-container").append(div);
//     });
//   } catch (err) {
//     console.log(`Error, ${err}`);
//   }
//   loading.style.display = "none";
// }

// const load_btn = document.querySelector("#load-btn");
// load_btn.addEventListener("click", getPosts);

// function createBubble() {
//   const bubble = document.createElement("div");
//   bubble.classList.add("bubble");
//   const size = Math.floor(Math.random() * 40) + 10;
//   bubble.style.width = size + "px";
//   bubble.style.height = size + "px";
//   bubble.style.left = Math.random() * 100 + "vw";
//   bubble.style.top = Math.random() * 100 + "vh";
//   const duraction = Math.random() * 2 + 3;
//   bubble.style.animationDuration = duraction + "s";
//   bubble.style.setProperty("--x1", Math.random() * 60 - 30 + "px");
//   bubble.style.setProperty("--x2", Math.random() * 60 - 30 + "px");
//   document.body.append(bubble);
//   setTimeout(() => {
//     bubble.remove();
//   }, duraction * 1000);
// }
// setInterval(createBubble, 100);

// window.addEventListener("scroll", () => {
//   const paralax = document.querySelector(".parallax-bg");
//   const scrolly = window.scrollY;
//   paralax.style.transform = `translateY(${scrolly * 0.5}px)`;
// });

// const accordion = document.querySelector(".accordion");
// accordion.addEventListener("click", (event) => {
//   const accord = event.target.closest(".accordion-item");
//   if (!accord) return;

//   const current = accord.querySelector(".under");

//   document.querySelectorAll(".under").forEach((i) => {
//     if (i !== current) i.classList.remove("active");
//   });

//   current.classList.toggle("active");
// });

const projects = [
  {
    title: "Сайт кафе",
    category: "WordPress",
    img: "https://picsum.photos/600/400?random=1",
    desc: "Лендінг для кафе з меню та бронюванням",
  },
  {
    title: "Інтернет магазин",
    category: "WooCommerce",
    img: "https://picsum.photos/600/400?random=2",
    desc: "Магазин одягу з фільтрами",
  },
  {
    title: "Корпоративний сайт",
    category: "WordPress",
    img: "https://picsum.photos/600/400?random=3",
    desc: "Сайт для будівельної компанії",
  },
  {
    title: "Лендінг",
    category: "HTML/CSS",
    img: "https://picsum.photos/600/400?random=4",
    desc: "Лендінг для мобільного додатку",
  },
];

projects.forEach(({ title, category, img, desc }) => {
  const slide = document.createElement("div");
  slide.classList.add("swiper-slide");
  slide.dataset.title = title;
  slide.dataset.category = category;
  slide.dataset.desc = desc;
  const image = document.createElement("img");
  image.classList.add("image");
  image.src = img;
  slide.append(image);
  document.querySelector(".swiper-wrapper").prepend(slide);
});

const swiper = new Swiper(".swiper", {
  loop: true,
  loopedSlides: 4,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  on: {
    init: function () {
      createPagination();
      updatePagination(this.realIndex);
      content(this.realIndex);
    },
    slideChange: function () {
      updatePagination(this.realIndex);
      content(this.realIndex);
    },
  },
});

function content(index) {
  const content = document.querySelector(".content");

  const slide = document.querySelectorAll(".swiper-slide");

  const activeSlide = slide[index];

  const div = document.querySelector(".content-text");

  document.querySelector(".slide-title").textContent =
    activeSlide.dataset.title;
  document.querySelector(".slide-category").textContent =
    activeSlide.dataset.category;
  document.querySelector(".slide-desc").textContent = activeSlide.dataset.desc;
}
function createPagination() {
  const pagination = document.querySelector(".my-pagination");

  projects.forEach((i, index) => {
    const btn = document.createElement("button");
    btn.textContent = i.category;
    btn.addEventListener("click", () => {
      swiper.slideTo(index);
    });
    pagination.append(btn);
  });
}
function updatePagination(index) {
  document.querySelectorAll(".my-pagination button").forEach((btn, i) => {
    btn.classList.toggle("active", i === index);
  });
}
