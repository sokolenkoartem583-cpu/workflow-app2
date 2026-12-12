export default defineEventHandler(async (event) => {
  // Имитация задержки сети
  await new Promise(resolve => setTimeout(resolve, 500))
  
  const query = getQuery(event)

  let result = [
    { id: 1, title: 'Настроить почту', status: 'open', priority: 'high' },
    { id: 2, title: 'Забыл пароль', status: 'closed', priority: 'low' },
    { id: 3, title: 'Не работает VPN', status: 'in_progress', priority: 'high' },
    { id: 4, title: 'Обновить Windows', status: 'open', priority: 'medium' },
    { id: 5, title: 'Купить мышь', status: 'open', priority: 'low' },
    { id: 6, title: 'Настроить принтер', status: 'in_progress', priority: 'medium' },
    { id: 7, title: 'Доступ к папке', status: 'closed', priority: 'medium' },
    { id: 8, title: 'Ошибка в 1С', status: 'open', priority: 'high' },
    { id: 9, title: 'Подключить монитор', status: 'open', priority: 'low' },
    { id: 10, title: 'Слетела лицензия', status: 'in_progress', priority: 'high' },
    { id: 11, title: 'Настроить CRM', status: 'open', priority: 'medium' },
    { id: 12, title: 'Сделать бэкап', status: 'closed', priority: 'low' },
  ]

  // Фильтрация по статусу
  if (query.status && query.status !== 'all') {
    result = result.filter(r => r.status === query.status)
  }

  // Поиск по названию
  if (query.search) {
    const searchLower = String(query.search).toLowerCase()
    result = result.filter(r => r.title.toLowerCase().includes(searchLower))
  }

  return result
})