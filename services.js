const services = [
    {
        title: "Дизайн сайта",
        img: "https://avatars.mds.yandex.net/get-altay/902116/2a00000187b441625372083bc4ba25793073/XXL_height"
    },
    {
        title: "Создание брендинга",
        img: "https://avatars.mds.yandex.net/i?id=02452c27d630cf69ea37dc6e0784616c_l-5233966-images-thumbs&n=13"
    },
    {
        title: "Оформление социальных сетей",
        img: "https://xakep.ru/wp-content/uploads/2017/06/129749/telegram.jpg"
    },
    {
        title: "Дизайн постера",
        img: "photos/poster.jpg"
    },
    {
        title: "Создание логотипа",
        img: "https://avatars.mds.yandex.net/get-ydo/9712213/2a0000018c73a8555a098bdd42e136f469b5/diploma"
    },
    {
        title: "Работа с печатной продукцией",
        img: "photos/print.webp"
    }
];

const container = document.getElementById("cards_container");

if (container) {
    services.forEach(service => {
        container.innerHTML += `
            <label class="card">
                <input type="checkbox" name="services[]" value="${service.title}">
                <div class="content">
                    <img src="${service.img}" alt="">
                    <h3>${service.title}</h3>
                </div>
            </label>
        `;
    });
}
