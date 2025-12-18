import Header from "@widgets/header/Header";

export default function Home() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Добро пожаловать в Usta.uz</h1>
      <p className="text-gray-600 mb-8">
        Найдите проверенного специалиста для любых услуг в Фергане
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Карточки категорий */}
        {['Сантехика', 'Электрика', 'Строительство', 'Отделка', 'Уборка', 'Ремонт окон'].map((category) => (
          <div
            key={category}
            className="bg-white rounded-lg p-6 shadow hover:shadow-lg transition cursor-pointer border border-gray-200"
          >
            <div className="text-4xl mb-2">
              {category === 'Сантехика' && '🔧'}
              {category === 'Электрика' && '⚡'}
              {category === 'Строительство' && '🏗️'}
              {category === 'Отделка' && '🎨'}
              {category === 'Уборка' && '🧹'}
              {category === 'Ремонт окон' && '🪟'}
            </div>
            <h3 className="font-semibold text-lg">{category}</h3>
            <p className="text-gray-500 text-sm">Найти мастера</p>
          </div>
        ))}
      </div>

      <Header />
    </div>
  );
}
