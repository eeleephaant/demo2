Course.find_or_create_by!(title: "Вождение катера — базовый курс") do |c|
  c.course_type = :motorboat
  c.description = "Очное обучение управлению моторным катером на внутренних водных путях"
end

Course.find_or_create_by!(title: "Вождение катера — продвинутый курс") do |c|
  c.course_type = :motorboat
  c.description = "Углублённая подготовка по маневрированию и швартовке катера"
end

Course.find_or_create_by!(title: "Управление круизным лайнером") do |c|
  c.course_type = :cruise_liner
  c.description = "Курс для капитанов и помощников капитанов круизных судов"
end

Course.find_or_create_by!(title: "Круизный лайнер — навигация и безопасность") do |c|
  c.course_type = :cruise_liner
  c.description = "Обучение правилам плавания и безопасности на круизных лайнерах"
end

Course.find_or_create_by!(title: "Вождение яхты — начальный уровень") do |c|
  c.course_type = :yacht
  c.description = "Базовые навыки управления парусной и моторной яхтой"
end

Course.find_or_create_by!(title: "Вождение яхты — практика в море") do |c|
  c.course_type = :yacht
  c.description = "Практические занятия по управлению яхтой в открытой акватории"
end

puts "Seeds загружены: #{Course.count} программ обучения"
