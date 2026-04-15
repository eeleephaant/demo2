Course.find_or_create_by!(title: "Повышение квалификации — Бухгалтерский учёт") do |c|
  c.course_type = :qualification
  c.description = "Курс повышения квалификации по бухгалтерскому учёту"
end

Course.find_or_create_by!(title: "Повышение квалификации — Управление персоналом") do |c|
  c.course_type = :qualification
  c.description = "Курс повышения квалификации по HR"
end

Course.find_or_create_by!(title: "Переподготовка — Информационные технологии") do |c|
  c.course_type = :retraining
  c.description = "Курс переподготовки по IT-специальностям"
end

Course.find_or_create_by!(title: "Переподготовка — Экономика и финансы") do |c|
  c.course_type = :retraining
  c.description = "Курс переподготовки по экономике"
end

Course.find_or_create_by!(title: "Охрана труда — Базовый курс") do |c|
  c.course_type = :labor_safety
  c.description = "Базовый курс по охране труда"
end

Course.find_or_create_by!(title: "Охрана труда — Расширенный курс") do |c|
  c.course_type = :labor_safety
  c.description = "Расширенный курс по охране труда для руководителей"
end

puts "Seeds загружены: #{Course.count} курсов"
