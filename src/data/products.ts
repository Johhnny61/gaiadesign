import type { Product } from '../types'
import { mockImages } from './images'

const defaultProducts: Product[] = [
  {
    id: 'suits',
    title: 'Костюмы',
    subtitle: 'Идеальная посадка и премиальные ткани',
    description:
      'Классические и современные костюмы с безупречной посадкой. Работаем с премиальной шерстью, кашемиром и смесовыми тканями. Полный цикл: лекала, пробный образец, серийное производство и контроль качества на каждом этапе.',
    coverImage: mockImages.catalog.suits,
    images: [
      mockImages.catalog.suits,
      mockImages.hero,
      mockImages.about,
      mockImages.catalog.outerwear,
    ],
  },
  {
    id: 'dresses',
    title: 'Платья',
    subtitle: 'Элегантные силуэты haute couture',
    description:
      'Платья для капсульных коллекций и special occasions. Точная работа с кружевом, шёлком и структурными материалами. Индивидуальная подгонка лекал под ваш бренд и размерную сетку.',
    coverImage: mockImages.catalog.dresses,
    images: [
      mockImages.catalog.dresses,
      mockImages.catalog.suits,
      mockImages.about,
      mockImages.catalog.casual,
    ],
  },
  {
    id: 'outerwear',
    title: 'Верхняя одежда',
    subtitle: 'Структура, форма, безупречная отделка',
    description:
      'Пальто, тренчи, куртки и жакеты с акцентом на конструкцию и долговечность. Усиленные швы, качественная фурнитура, строгий контроль геометрии изделия.',
    coverImage: mockImages.catalog.outerwear,
    images: [
      mockImages.catalog.outerwear,
      mockImages.catalog.suits,
      mockImages.hero,
      mockImages.catalog.accessories,
    ],
  },
  {
    id: 'casual',
    title: 'Кэжуал',
    subtitle: 'Минимализм в каждой детали',
    description:
      'Повседневные модели с чистым кроем и тактильными тканями. Футболки, худи, брюки, рубашки — производство от малых партий до полноценных коллекций.',
    coverImage: mockImages.catalog.casual,
    images: [
      mockImages.catalog.casual,
      mockImages.catalog.dresses,
      mockImages.about,
      mockImages.catalog.suits,
    ],
  },
  {
    id: 'accessories',
    title: 'Аксессуары',
    subtitle: 'Завершающий штрих вашей коллекции',
    description:
      'Шарфы, сумки, пояса и другие аксессуары, дополняющие вашу линейку. Точная отделка, брендирование и упаковка под ваши стандарты.',
    coverImage: mockImages.catalog.accessories,
    images: [
      mockImages.catalog.accessories,
      mockImages.catalog.casual,
      mockImages.hero,
      mockImages.catalog.dresses,
    ],
  },
]

export function getDefaultProducts(): Product[] {
  return defaultProducts
}

export function findProduct(id: string, products: Product[]): Product | undefined {
  return products.find((p) => p.id === id)
}
