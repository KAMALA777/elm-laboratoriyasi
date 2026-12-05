// Bu fayl səsli oxuma üçün ingilis (en) və rus (ru) tərcümələrini saxlayır.
// Əlçatanlıq panelində səsli oxuma dili EN və ya RU seçiləndə 🔊 düyməsi bu tərcüməni oxuyur. Tərcümə yoxdursa, mətn olduğu kimi oxunur.
(function () {
  var T = window.TERCUME = window.TERCUME || {};
  // Simulyatorlar: [məqsəd, sadə izah]
  var SIM = {
    ohm: {
      en: ["Discover the relationship between current, voltage and resistance (I = U / R).", "Close the circuit and the lamp lights up. Add a battery and the lamp shines brighter."],
      ru: ["Открыть связь между силой тока, напряжением и сопротивлением (I = U / R).", "Замкни цепь, и лампа загорится. Добавь батарейку, и лампа станет ярче."]
    },
    atis: {
      en: ["Discover how the launch angle, initial speed and gravity affect the flight distance and height.", "Choose the angle and press “Throw”. Hit the target with the ball!"],
      ru: ["Узнать, как угол броска, начальная скорость и сила тяжести влияют на дальность и высоту полёта.", "Выбери угол и нажми «Бросить». Попади мячом в цель!"]
    },
    ph: {
      en: ["Find out whether everyday substances are acidic, neutral or basic, and see how adding water changes the pH.", "Put a substance into the glass. Look at the colour: red is acid, green is neutral, purple is a base."],
      ru: ["Определить, являются ли бытовые вещества кислотами, нейтральными или щелочами, и увидеть, как вода меняет pH.", "Положи вещество в стакан. Посмотри на цвет: красный — кислота, зелёный — нейтральное, фиолетовый — щёлочь."]
    },
    bitki: {
      en: ["Observe that a plant needs light, water and the right temperature to grow.", "Give the plant water and put it in the sun. The plant is happy and grows!"],
      ru: ["Наблюдать, что растению для роста нужны свет, вода и подходящая температура.", "Полей растение и поставь его на солнце. Растение радуется и растёт!"]
    },
    qics: {
      en: ["Understand how HIV reduces the CD4 cells of the immune system, what the AIDS stage is, and how treatment keeps the virus under control.", "Our body has protective cells. The virus reduces them, but medicine holds the virus back and the protectors multiply again."],
      ru: ["Понять, как ВИЧ уменьшает клетки CD4 иммунной системы, что такое стадия СПИДа и как лечение держит вирус под контролем.", "В нашем теле есть защитные клетки. Вирус уменьшает их, а лекарство сдерживает вирус, и защитники снова размножаются."]
    },
    ekosistem: {
      en: ["Understand how predator and prey populations depend on each other and how balance is formed.", "Give more grass: the rabbits multiply. Add a fox: the rabbits decrease."],
      ru: ["Понять, как популяции хищника и жертвы зависят друг от друга и как возникает равновесие.", "Дай больше травы: зайцы размножаются. Добавь лису: зайцев становится меньше."]
    },
    kesrler: {
      en: ["Understand that a fraction means equal parts of a whole and learn to compare two fractions.", "Cut the pizza into pieces. Touch a piece and colour it. A half, a third, a quarter!"],
      ru: ["Понять, что дробь — это равные части целого, и научиться сравнивать две дроби.", "Раздели пиццу на части. Нажми на кусочек и раскрась его. Половина, треть, четверть!"]
    },
    fesiller: {
      en: ["Understand that day and night come from the Earth spinning on its axis, and seasons come from the tilt of the axis.", "In the day we see the Sun, at night the Moon and stars. Summer is hot, winter is cold."],
      ru: ["Понять, что день и ночь возникают из-за вращения Земли вокруг своей оси, а времена года — из-за наклона оси.", "Днём видно Солнце, ночью — Луну и звёзды. Летом жарко, зимой холодно."]
    },
    robot: {
      en: ["Learn that an algorithm is the correct order of steps and that repetition makes a program shorter.", "Press the arrow buttons so the robot goes to the star. Each step is said aloud."],
      ru: ["Узнать, что алгоритм — это правильный порядок шагов, а повторение делает программу короче.", "Нажимай кнопки со стрелками, чтобы робот дошёл до звезды. Каждый шаг произносится вслух."]
    },
    sulfat: {
      en: ["Compare the reactions of sulfuric acid with metals, a basic oxide, an alkali and salts, and see the difference between dilute and concentrated acid.", "Drop a substance into the acid and watch: bubbles, a colour change, a white precipitate, or nothing at all?"],
      ru: ["Сравнить реакции серной кислоты с металлами, основным оксидом, щёлочью и солями, увидеть разницу между разбавленной и концентрированной кислотой.", "Брось вещество в кислоту и посмотри: пузырьки, изменение цвета, белый осадок или ничего?"]
    },
    qicsyol: {
      en: ["Tell apart the ways HIV is and is not transmitted, know how to protect yourself, and understand that discrimination against people living with HIV is groundless.", "Look at the picture and choose: is HIV transmitted this way or not? Shaking hands and hugging are safe."],
      ru: ["Различать, как ВИЧ передаётся и как не передаётся, знать способы защиты и понимать, что дискриминация людей с ВИЧ необоснованна.", "Посмотри на картинку и выбери: передаётся ли ВИЧ таким путём? Рукопожатие и объятия безопасны."]
    }
  };
  (window.SIMULYATORLAR || []).forEach(function (s) {
    var t = SIM[s.id]; if (!t) return;
    T[s.meqsed] = { en: t.en[0], ru: t.ru[0] };
    T[s.sade] = { en: t.en[1], ru: t.ru[1] };
  });
  T["Saytımız bütün siniflərin şagirdlərinə, müəllimlərə və valideynlərə fizika, kimya, biologiya, riyaziyyat, coğrafiya və informatika anlayışlarını interaktiv virtual laboratoriyada sınaqdan keçirərək öyrənməyə kömək edir."] = {
    en: "Our website helps pupils of all grades, teachers and parents learn physics, chemistry, biology, maths, geography and computer science by testing ideas in an interactive virtual laboratory.",
    ru: "Наш сайт помогает ученикам всех классов, учителям и родителям изучать физику, химию, биологию, математику, географию и информатику, проверяя идеи в интерактивной виртуальной лаборатории."
  };
})();
