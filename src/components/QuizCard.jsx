import React, { useState, useRef } from 'react';

const TASKS = [
  { title: 'Рассчитать КП по файлу', sub: 'Есть спецификация, рендер или план зала' },
  { title: 'Подобрать мебель в бюджет', sub: 'Предложим серийные модели под формат' },
  { title: 'Изготовить по эскизу', sub: 'Нестандартные габариты, опоры или формы' },
  { title: 'Заказать сэмпл-бокс', sub: 'Бесплатные палетки тканей и выкрасы' },
];

const ROLES = ['Дизайнер интерьера', 'Комплектатор', 'Владелец / управляющий'];
const SCALES = ['До 20 мест', '20–60 мест', '60+ мест / отель', 'Пока ориентировочно'];
const CHANNELS = ['Ответить в Telegram', 'Позвонить по телефону', 'Прислать на Email'];

export default function QuizCard({ initialTask = 'Рассчитать КП по файлу', contextNote = '', onSuccess }) {
  const [step, setStep] = useState(1);
  const [task, setTask] = useState(initialTask);
  const [role, setRole] = useState('Дизайнер интерьера');
  const [scale, setScale] = useState('20–60 мест');
  const [cityDate, setCityDate] = useState('');
  const [fileName, setFileName] = useState('');
  const [cloudLink, setCloudLink] = useState('');
  const [channel, setChannel] = useState('Ответить в Telegram');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const fileRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (onSuccess) onSuccess();
  };

  if (submitted) {
    return (
      <div className="rounded-[1.5rem] bg-[#F6F4F9] p-10 h-[33.125rem] flex flex-col items-center justify-center text-center animate-fade-up">
        <div className="w-14 h-14 rounded-full bg-[#6B3CF5]/12 text-[#6B3CF5] flex items-center justify-center text-2xl font-medium">
          ✓
        </div>
        <h3 className="mt-5 text-[1.5rem] font-medium text-[#3F2B46]">
          Заявка принята — вернёмся с расчётом за 2 часа
        </h3>
        <p className="mt-2 max-w-[27.5rem] text-[0.8125rem] text-[#69576F]">
          Задача: <strong className="font-medium text-[#3F2B46]">{task}</strong> ({role}). Напишем в выбранный канал ({channel.toLowerCase()}) в рабочее время.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setStep(1);
          }}
          className="mt-7 rounded-full bg-[#3F2B46] px-6 py-3 text-[0.75rem] font-medium text-white hover:bg-[#2d1d33] transition"
        >
          Отправить ещё один расчёт
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-[1.5rem] bg-[#F6F4F9] p-9 h-[33.125rem] flex flex-col justify-between">
      {/* Top 3-Step Progress Bar */}
      <div>
        <div className="flex items-center justify-between gap-4">
          <div className="grid grid-cols-3 gap-4 flex-1">
            {[
              [1, '01 · Задача и роль'],
              [2, '02 · Объект и файл'],
              [3, '03 · Контакты'],
            ].map(([n, label]) => (
              <button
                key={n}
                type="button"
                onClick={() => setStep(n)}
                className="text-left"
              >
                <div
                  className={`h-[2px] w-full transition-all ${
                    step === n
                      ? 'bg-[#6B3CF5]'
                      : step > n
                      ? 'bg-[#3F2B46]/55'
                      : 'bg-[#3F2B46]/12'
                  }`}
                />
                <div
                  className={`mt-2 text-[0.6875rem] ${
                    step === n ? 'font-medium text-[#3F2B46]' : 'text-[#9C90A2]'
                  }`}
                >
                  {label}
                </div>
              </button>
            ))}
          </div>
          <span className="text-[0.6875rem] font-medium text-[#9C90A2] shrink-0">Шаг {step} из 3</span>
        </div>

        {contextNote && (
          <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[0.6875rem] text-[#3F2B46]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6B3CF5]" />
            {contextNote}
          </div>
        )}
      </div>

      {/* STEP 1 */}
      {step === 1 && (
        <div className="my-auto animate-fade-up">
          <div className="text-[1.125rem] font-medium text-[#3F2B46]">Что нужно рассчитать?</div>
          <div className="mt-3.5 grid grid-cols-2 gap-3">
            {TASKS.map((tk) => {
              const isAct = task === tk.title;
              return (
                <button
                  key={tk.title}
                  type="button"
                  onClick={() => setTask(tk.title)}
                  className={`rounded-[1rem] p-4 text-left flex items-start gap-3 transition ${
                    isAct ? 'bg-white' : 'bg-white/55 hover:bg-white/80'
                  }`}
                >
                  <span
                    className={`mt-0.5 w-3.5 h-3.5 rounded-full shrink-0 transition ${
                      isAct ? 'bg-[#6B3CF5]' : 'bg-[#E6E3E8]'
                    }`}
                  />
                  <div>
                    <div className="text-[0.875rem] font-medium text-[#3F2B46]">{tk.title}</div>
                    <div className="text-[0.75rem] text-[#9C90A2] mt-0.5">{tk.sub}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-6 text-[1rem] font-medium text-[#3F2B46]">Ваша роль в проекте</div>
          <div className="mt-3 flex items-center gap-2.5">
            {ROLES.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`rounded-full px-4 py-2 text-[0.75rem] transition ${
                  role === r
                    ? 'bg-[#3F2B46] text-white font-medium'
                    : 'bg-white/80 text-[#3F2B46] hover:bg-white'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div className="my-auto space-y-5 animate-fade-up">
          <div>
            <div className="text-[1.125rem] font-medium text-[#3F2B46]">Масштаб зала</div>
            <div className="mt-3 flex items-center gap-2.5">
              {SCALES.map((sc) => (
                <button
                  key={sc}
                  type="button"
                  onClick={() => setScale(sc)}
                  className={`rounded-full px-4 py-2 text-[0.75rem] transition ${
                    scale === sc
                      ? 'bg-[#3F2B46] text-white font-medium'
                      : 'bg-white/80 text-[#3F2B46] hover:bg-white'
                  }`}
                >
                  {sc}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[0.75rem] font-medium text-[#69576F]">
              Город и желаемая дата поставки (необязательно)
            </label>
            <input
              type="text"
              value={cityDate}
              onChange={(e) => setCityDate(e.target.value)}
              placeholder="Например: Москва, открытие в мае 2026"
              className="mt-2 w-full rounded-[0.875rem] bg-white px-4 py-3 text-[0.8125rem] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
            />
          </div>

          <div>
            <div className="text-[0.75rem] font-medium text-[#69576F]">
              Спецификация, рендер или план зала (необязательно)
            </div>
            <div className="mt-2 grid grid-cols-2 gap-3">
              <input
                ref={fileRef}
                type="file"
                className="hidden"
                onChange={(e) => setFileName(e.target.files?.[0]?.name || '')}
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="rounded-[1rem] border border-dashed border-[#6B3CF5]/35 bg-white/75 p-4 text-center hover:bg-white transition flex flex-col items-center justify-center h-[6.5rem]"
              >
                <span className="text-[0.8125rem] font-medium text-[#6B3CF5]">
                  {fileName ? `✓ ${fileName}` : '↑ Прикрепить файл проекта'}
                </span>
                <span className="mt-1 text-[0.6875rem] text-[#9C90A2]">PDF, XLSX, DWG, JPG · до 25 МБ</span>
              </button>

              <div className="rounded-[1rem] bg-white p-4 h-[6.5rem] flex flex-col justify-between">
                <div className="text-[0.75rem] font-medium text-[#3F2B46]">Или вставьте ссылку на облако</div>
                <input
                  type="url"
                  value={cloudLink}
                  onChange={(e) => setCloudLink(e.target.value)}
                  placeholder="https://disk.yandex.ru/d/..."
                  className="w-full text-[0.8125rem] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
                />
                <div className="text-[0.6875rem] text-[#9C90A2]">Удобно для тяжёлых папок с рендерами</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <form id="dizio-quiz-form" onSubmit={handleSubmit} className="my-auto space-y-4 animate-fade-up">
          <div>
            <div className="text-[1.125rem] font-medium text-[#3F2B46]">Куда прислать расчёт за 2 часа?</div>
            <div className="mt-3 flex items-center gap-2.5">
              {CHANNELS.map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => setChannel(ch)}
                  className={`rounded-full px-4 py-2 text-[0.75rem] transition ${
                    channel === ch
                      ? 'bg-[#3F2B46] text-white font-medium'
                      : 'bg-white/80 text-[#3F2B46] hover:bg-white'
                  }`}
                >
                  {ch}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[0.75rem] font-medium text-[#69576F]">Ваше имя *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Никита"
                className="mt-1.5 w-full rounded-[0.875rem] bg-white px-4 py-3 text-[0.8125rem] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
              />
            </div>
            <div>
              <label className="block text-[0.75rem] font-medium text-[#69576F]">
                Telegram (@username) или телефон *
              </label>
              <input
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="@nikita_design"
                className="mt-1.5 w-full rounded-[0.875rem] bg-white px-4 py-3 text-[0.8125rem] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[0.75rem] font-medium text-[#69576F]">
              Email для официального КП с НДС (необязательно)
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="studio@example.ru"
              className="mt-1.5 w-full rounded-[0.875rem] bg-white px-4 py-3 text-[0.8125rem] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
            />
          </div>

          <div className="text-[0.6875rem] text-[#9C90A2]">
            Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности. Без спама — только расчёт по вашему объекту.
          </div>
        </form>
      )}

      {/* Bottom Footer Controls */}
      <div className="hairline-t pt-5 flex items-center justify-between">
        {step === 1 ? (
          <span className="text-[0.75rem] text-[#9C90A2]">
            На следующем шаге — масштаб зала и загрузка файла или ссылки на диск
          </span>
        ) : (
          <button
            type="button"
            onClick={() => setStep(step - 1)}
            className="text-[0.8125rem] font-medium text-[#69576F] hover:text-[#3F2B46]"
          >
            ← Назад
          </button>
        )}

        {step < 3 ? (
          <button
            type="button"
            onClick={() => setStep(step + 1)}
            className="rounded-full bg-[#6B3CF5] px-6 py-3 text-[0.8125rem] font-medium text-white hover:bg-[#5c2ee8] transition"
          >
            {step === 1 ? 'Далее: объект и файл →' : 'Далее: контакты →'}
          </button>
        ) : (
          <button
            type="submit"
            form="dizio-quiz-form"
            className="rounded-full bg-[#6B3CF5] px-7 py-3 text-[0.8125rem] font-medium text-white hover:bg-[#5c2ee8] transition"
          >
            Отправить на расчёт →
          </button>
        )}
      </div>
    </div>
  );
}
