export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white p-10">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-6xl font-bold mb-6">
          NEXUS AI
        </h1>

        <p className="text-xl text-gray-300 mb-10">
          Найди лучший искусственный интеллект для любой задачи
        </p>

        <div className="bg-white rounded-2xl p-3 flex">
          <input
            className="flex-1 text-black p-4 outline-none rounded-xl"
            placeholder="Что вы хотите сделать?"
          />

          <button className="bg-purple-600 px-8 rounded-xl">
            Найти
          </button>
        </div>


        <h2 className="text-3xl font-bold mt-16 mb-6">
          Популярные задачи
        </h2>


        <div className="grid grid-cols-2 gap-4">

          {[
            "Создать сайт",
            "Найти работу",
            "Сделать видео",
            "Создать бизнес",
            "Написать текст",
            "Создать дизайн"
          ].map((item) => (
            <div
              key={item}
              className="bg-zinc-900 p-6 rounded-2xl hover:bg-zinc-800"
            >
              {item}
            </div>
          ))}

        </div>

      </div>
    </main>
  );
}