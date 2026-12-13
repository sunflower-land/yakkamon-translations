# Yakkamon translation glossary

Read by the translation bot with every request, and by anyone translating
by hand. Rules first, then the fixed terms. Keep it short: every line here
rides along with every batch.

## Voice

- Casual and warm, second person singular, informal. Spanish: `tú`, never
  `usted`, neutral Latin American. Portuguese: Brazilian, `você`.
  Indonesian: `kamu`, never `Anda`; everyday standard Indonesian, not slang
  (no `gue`/`lo`), the way a friendly mobile game talks. Russian: `ты`,
  never `вы`, plain modern Russian. Simplified Chinese: `你`, never `您`,
  mainland usage and Simplified characters only.
- Short labels stay short. Buttons, tabs, stat labels and battle pop-ups
  have almost no room; prefer the shortest natural phrasing over a literal
  one. A one-word button should come back as one or two words.
- The hint beside a string says what it is on screen (a button, a stat
  label, who a skill effect lands on). Trust it over a guess from the words.
- No em dashes anywhere. The source writes ` - ` and so do you.
- Keep the source's case style: ALL CAPS stays ALL CAPS, lowercase stays
  lowercase. A Title Case name follows the target language's own
  convention (Spanish and Portuguese capitalise only the first word of a
  name, so "Basic Lure" -> "Señuelo básico"; Indonesian keeps Title Case
  for names, so "Basic Lure" -> "Pemikat Dasar"; Russian capitalises only
  the first word, so "Basic Lure" -> "Простой манок"). Chinese has no case;
  an ALL CAPS button is simply the plain word.
- Keep the punctuation shape: "..." stays, "!" stays. Spanish adds the
  opening "¡" and "¿". Chinese uses full-width punctuation (，。！？：)
  and "……" for "...", but keeps the source's " - " (never "——").

## Never translate

- Yakkamon - the game and its creatures, as a word and lowercase
  mid-sentence ("4 new yakkamon").
- FLOWER - the token, always uppercase in the source. "Flower" as a balance
  label stays "Flower".
- Species names: every Yakkamon species name
  (Pudge, Conkar, Pipclaw, Moogma, Arok, Woogett, Kidna, Malandrix,
  Raigo, Salu...) - also lowercase mid-sentence ("three conkerino"). A
  description that plays on a name ("a cheerful waddler") is prose and
  does translate.
- Placeholders in braces - `{monster}`, `{count}`, `{n}`. Same spelling,
  same set, moved to wherever the sentence needs them.
- USD, HP, URLs, markdown markers (`**`, `*`, `-`, `>`), "Pumpkin Pete",
  "The Yakkamon Team" keeps "Yakkamon".
- Web3 names: Ronin, RON, Ronin Launchpad, Axie, Pixels, Craft World,
  Ronkeverse, Moku, Sunflower Land, Discord, Google, iPhone, Android,
  Safari and Chrome as browsers.
- "PLACEHOLDER" and "Button" - dev stand-ins the hint marks as such.

## Contexts and place names

- A key written `text|context` ("Dark|display theme", "Grass|crop") is
  that text in that one meaning, split from the plain "Dark" (the monster
  type). Translate only `text`; the `|context` never appears on screen.
- A hunting ground, Safari zone or building name dropped into a sentence
  (`{ground}`, `{zone}`, `{building}`) can be any gender or number, so no
  article or contraction can agree with it. Lead with the name instead
  ("{ground}: um Yakkamon foi avistado!") or end on it after a colon.
  Common nouns are never dropped into sentences - each place has its own
  whole line ("Walking to tree" -> "Yendo al árbol").

## Plurals

A `{count}` string comes as a pair: the `one` form ("{count} day ago") and
the `other` form ("{count} days ago"). Translate each so it reads right for
its own count. Portuguese's `one` form also covers zero. Indonesian has no
plural forms and always shows the `other` form, even for 1: translate both
the same, with no reduplication after a number ("3 hari", never
"3 hari-hari"). Chinese is the same: no plural, both forms identical, with
the measure word a number needs ("{count} 天前", "{count} 只 Yakkamon").

Russian needs three forms but only gets two: `one` (1, 21, 31...) and
`other`, which the game shows for 2-4 AND 5-20 alike. Write `other` so it
reads right for any number - put the number after a colon ("Осталось боёв:
{count}", "Дней назад: {count}") rather than "{count} дней", which is wrong
for 2, 3 and 4.

## Fixed terms

- Russian: `Common` and `Uncommon` are `Обычный` and `Необычный` for rarity. `Normal` is `Стандартный` for the battle type.

| English | Español | Português | Bahasa Indonesia | Русский | 简体中文 |
|---|---|---|---|---|---|
| Trainer | Entrenador | Treinador | Pelatih | Тренер | 训练师 |
| Squad | Equipo | Equipe | Tim | Отряд | 队伍 |
| Farm | Granja | Fazenda | Kebun | Ферма | 农场 |
| Farm House | Casa de la granja | Casa da fazenda | Rumah Kebun | Дом на ферме | 农舍 |
| Farmhouse Workshop / workshop | Taller de la granja / taller | Oficina da fazenda / oficina | Bengkel Kebun / bengkel | Мастерская фермы / мастерская | 农场工坊 / 工坊 |
| Hunter's Lodge | Cabaña del cazador | Cabana do caçador | Pondok Pemburu | Охотничий домик | 猎人小屋 |
| Refining Bench | Banco de refinado | Bancada de refino | Meja Pemurnian | Верстак очистки | 精炼台 |
| Ripening House | Casa de maduración | Casa de maturação | Rumah Pematangan | Дом созревания | 催熟屋 |
| Lumber Yard | Aserradero | Serraria | Penggergajian | Лесопилка | 伐木场 |
| Hunting Ground / Hunting Area | Coto de caza / Zona de caza | Área de caça / Zona de caça | Lahan Berburu / Area Berburu | Охотничьи угодья / Зона охоты | 狩猎场 / 狩猎区 |
| Safari Zone | Zona Safari | Zona Safári | Zona Safari | Зона сафари | 游猎区 |
| hunt, hunter, hunting | cazar, cazador, caza | caçar, caçador, caça | berburu, pemburu, perburuan | охотиться, охотник, охота | 狩猎, 猎人, 狩猎 |
| catch (a Yakkamon) | atrapar | capturar | tangkap | поймать | 捕捉 |
| Bait | Cebo | Isca | Umpan | Приманка | 诱饵 |
| Lure (Basic / Good / Prime) | Señuelo (básico / bueno / superior) | Chamariz (básico / bom / supremo) | Pemikat (Dasar / Bagus / Unggul) | Манок (простой / хороший / отборный) | 诱引器 (基础 / 优良 / 顶级) |
| Plot (growing plot) | Parcela | Canteiro | Petak | Грядка | 地块 |
| Grower | Cultivador | Cultivador | Penanam | Садовод | 种植者 |
| Bin (resource bin) | Contenedor | Caixa | Peti | Ящик | 储物箱 |
| Bed | Cama | Cama | Kasur | Кровать | 床 |
| Feeder, feed, Snack | Comedero, alimentar, Bocadillo | Comedouro, alimentar, Petisco | Tempat Makan, beri makan, Camilan | Кормушка, кормить, Лакомство | 喂食器, 喂食, 零食 |
| Cooking Pot | Olla | Panela | Panci Masak | Котёл | 烹饪锅 |
| Craft / Crafting / Order | Fabricar / Fabricación / Pedido | Fabricar / Fabricação / Pedido | Buat / Pembuatan / Pesanan | Создать / Создание / Заказ | 制作 / 制作 / 订单 |
| Contract, package (of contracts) | Contrato, lote | Contrato, pacote | Kontrak, paket | Контракт, пакет | 合约, 合约包 |
| Expansion, Island | Expansión, Isla | Expansão, Ilha | Perluasan, Pulau | Расширение, Остров | 扩建, 岛屿 |
| Wood, Lumber, Logs, Timber, Planks | Madera, Tablones, Troncos, Maderos, Tablas | Madeira, Tábuas, Toras, Madeiras, Pranchas | Kayu, Papan, Gelondong, Balok, Papan Tipis | Древесина, Пиломатериалы, Брёвна, Брус, Доски | 木材, 木料, 原木, 方木, 木板 |
| Clay, Clay Brick | Arcilla, Ladrillo de arcilla | Argila, Tijolo de argila | Tanah Liat, Bata Tanah Liat | Глина, Глиняный кирпич | 黏土, 黏土砖 |
| Berries, Berry Bush | Bayas, Arbusto de bayas | Bagas, Arbusto de bagas | Beri, Semak Beri | Ягоды, Ягодный куст | 浆果, 浆果丛 |
| Stone, Boulder, Ore, Iron Ore | Piedra, Roca, Mineral, Mineral de hierro | Pedra, Rocha, Minério, Minério de ferro | Batu, Bongkah Batu, Bijih, Bijih Besi | Камень, Валун, Руда, Железная руда | 石头, 巨石, 矿石, 铁矿石 |
| Fruit, Firefruit, Rockfruit | Fruta, Fruta de fuego, Fruta de roca | Fruta, Fruta de fogo, Fruta de pedra | Buah, Buah Api, Buah Batu | Фрукт, Огнеплод, Камнеплод | 果实, 火焰果, 岩石果 |
| Grass (the crop), Psycrops | Hierba, Psicultivos | Grama, Psicultivos | Rumput, Psitanaman | Трава, Псикультуры | 草, 灵能作物 |
| Chargrass, Embercrop, Crystalcrop | Hierba ígnea, Cultivo ascua, Cultivo cristal | Grama ígnea, Cultivo brasa, Cultivo cristal | Rumput Bara, Tanaman Bara, Tanaman Kristal | Жгучая трава, Тлеющий злак, Кристальный злак | 焦草, 余烬作物, 水晶作物 |
| Fertiliser, fertile | Fertilizante, fértil | Fertilizante, fértil | Pupuk, subur | Удобрение, плодородный | 肥料, 肥沃 |
| Gems, Coins | Gemas, Monedas | Gemas, Moedas | Permata, Koin | Самоцветы, Монеты | 宝石, 金币 |
| Charm | Amuleto | Amuleto | Jimat | Амулет | 护符 |
| Stamina | Energía | Energia | Stamina | Выносливость | 体力 |
| Level, Lv | Nivel, Nv | Nível, Nv | Level, Lv | Уровень, Ур. | 等级, Lv |
| ATK, DEF, PWR | ATQ, DEF, POD | ATQ, DEF, POD | ATK, DEF, PWR | АТК, ЗАЩ, СИЛ | 攻击, 防御, 威力 |
| SPD | VEL | VEL | SPD | СКР | 速度 |
| damage, buff, debuff | daño, mejora, penalización | dano, bônus, penalidade | damage, buff, debuff | урон, усиление, ослабление | 伤害, 增益, 减益 |
| seconds in short labels ("12s") | 12s | 12s | 12 dtk | 12 с | 12秒 |
| Pot (battle item), Potion Workshop | Poción, Taller de pociones | Poção, Oficina de poções | Ramuan, Bengkel Ramuan | Зелье, Мастерская зелий | 药水, 药水工坊 |
| Plant / Mineral / Energy Feed | Alimento vegetal / mineral / energético | Ração vegetal / mineral / energética | Pakan Tanaman / Mineral / Energi | Растительный / Минеральный / Энергетический корм | 植物饲料 / 矿物饲料 / 能量饲料 |
| Common, Uncommon, Rare, Legendary (skill tiers) | Común, Poco común, Rara, Legendaria | Comum, Incomum, Rara, Lendária | Umum, Tak Umum, Langka, Legendaris | Обычный, Необычный, Редкий, Легендарный | 普通, 少见, 稀有, 传说 |
| Release (a Yakkamon), Command Cap | Liberar, Límite de mando | Soltar, Limite de comando | Lepaskan, Batas Komando | Отпустить, Предел командования | 放生, 指挥上限 |
| attack, defence, speed, health (stats in prose) | ataque, defensa, velocidad, salud | ataque, defesa, velocidade, vida | serangan, pertahanan, kecepatan, darah | атака, защита, скорость, здоровье | 攻击, 防御, 速度, 生命 |
| ally, enemy | aliado, enemigo | aliado, inimigo | kawan, musuh | союзник, враг | 友方, 敌方 |
| squares (a range on the battle field) | casillas | casas | petak | клетки | 格 |
| Type (monster type) | Tipo | Tipo | Tipe | Тип | 属性 |
| Types: Grass, Fire, Water, Rock, Wind, Bug, Dark, Dragon, Electric, Flying, Ice, Normal, Psychic, Spirit, Cutting | Planta, Fuego, Agua, Roca, Viento, Bicho, Siniestro, Dragón, Eléctrico, Volador, Hielo, Normal, Psíquico, Espíritu, Cortante | Planta, Fogo, Água, Pedra, Vento, Inseto, Sombrio, Dragão, Elétrico, Voador, Gelo, Normal, Psíquico, Espírito, Cortante | Rumput, Api, Air, Batu, Angin, Serangga, Kegelapan, Naga, Listrik, Terbang, Es, Normal, Psikis, Roh, Tebas | Трава, Огонь, Вода, Камень, Ветер, Жук, Тьма, Дракон, Электро, Полёт, Лёд, Стандартный, Психо, Дух, Режущий | 草, 火, 水, 岩石, 风, 虫, 暗, 龙, 电, 飞行, 冰, 一般, 超能, 灵, 斩 |
| Skill (a battle move) | Habilidad | Habilidade | Jurus | Навык | 技能 |
| Stun / stunned | Aturdir / aturdido | Atordoar / atordoado | Lumpuhkan / lumpuh | Оглушить / оглушён | 眩晕 / 眩晕 |
| Shield (a battle state: extra health) | Escudo | Escudo | Perisai | Щит | 护盾 |
| Exhaust / Exhausted (cannot use skills) | Agotar / agotado | Exaurir / exausto | Lelahkan / lelah | Истощить / истощён | 力竭 / 力竭 |
| Strain / Strained (hurt each time it acts) | Tensión / en tensión | Tensão / em tensão | Tegang / tegang | Напряжение / под напряжением | 劳损 / 劳损 |
| Confuse / Confused | Confundir / confundido | Confundir / confuso | Bingungkan / bingung | Запутать / в замешательстве | 混乱 / 混乱 |
| Burn / Burned | Quemar / quemado | Queimar / queimado | Bakar / terbakar | Поджечь / горит | 灼烧 / 灼烧 |
| Poison / Poisoned | Envenenar / envenenado | Envenenar / envenenado | Racuni / keracunan | Отравить / отравлен | 中毒 / 中毒 |
| Taunt | Provocar | Provocar | Provokasi | Провокация | 嘲讽 |
| Reserve, Reserves (who waits to come into a battle) | Reserva, Reservas | Reserva, Reservas | Cadangan | Резерв, Резервы | 替补 |
| Skill Gauge, Gauge | Barra de habilidad, Barra | Barra de habilidade, Barra | Meter Jurus, Meter | Шкала навыка, Шкала | 技能槽, 能量槽 |
| autoattack | ataque automático | ataque automático | serangan otomatis | автоатака | 普通攻击 |
| Melee, Ranged, Magic (a skill's reach) | Cuerpo a cuerpo, A distancia, Mágico | Corpo a corpo, À distância, Mágico | Jarak Dekat, Jarak Jauh, Sihir | Ближний бой, Дальний бой, Магия | 近战, 远程, 魔法 |
| Power (a skill's strength) | Poder | Poder | Kekuatan | Сила | 威力 |
| front, back (of the battle line) | frente, fondo | frente, fundo | depan, belakang | передний ряд, задний ряд | 前排, 后排 |
| Shift, Shove, Pull, Swap, Retreat (moving in the line) | Desplazarse, Empujar, Atraer, Intercambiar, Retirarse | Deslocar-se, Empurrar, Puxar, Trocar, Recuar | Geser, Dorong, Tarik, Tukar, Mundur | Сдвиг, Толчок, Притяжение, Обмен, Отступление | 移位, 推开, 拉近, 换位, 后撤 |
| Socialise (a farm job) | Socializar | Socializar | Bersosialisasi | Общаться | 社交 |
| Super effective / Not very effective | Superefectivo / Poco efectivo | Supereficaz / Pouco eficaz | Sangat efektif / Kurang efektif | Суперэффективно / Малоэффективно | 效果绝佳 / 效果不佳 |
| Flee | Huir | Fugir | Kabur | Сбежать | 逃跑 |
| Gym, Rivals, Leaderboard | Gimnasio, Rivales, Clasificación | Ginásio, Rivais, Classificação | Gym, Rival, Papan Peringkat | Арена, Соперники, Рейтинг | 道馆, 对手, 排行榜 |
| Codex | Códice | Códex | Kodeks | Кодекс | 图鉴 |
| Inventory, Shop, Trade, Quests, News | Inventario, Tienda, Intercambio, Misiones, Noticias | Inventário, Loja, Troca, Missões, Notícias | Inventaris, Toko, Tukar, Misi, Berita | Инвентарь, Магазин, Обмен, Задания, Новости | 背包, 商店, 交易, 任务, 新闻 |
| Daily Rewards, streak | Recompensas diarias, racha | Recompensas diárias, sequência | Hadiah Harian, beruntun | Ежедневные награды, серия | 每日奖励, 连续 |
| Settings, Advanced, Audio, Language | Ajustes, Avanzado, Audio, Idioma | Configurações, Avançado, Áudio, Idioma | Pengaturan, Lanjutan, Audio, Bahasa | Настройки, Дополнительно, Звук, Язык | 设置, 高级, 音频, 语言 |
| Night tint | Tinte nocturno | Tom noturno | Rona malam | Ночной оттенок | 夜间色调 |
| Expand (land) | Expandir | Expandir | Perluas | Расширить | 扩建 |
| Referral | Referido | Indicação | Referal | Приглашение | 邀请 |
| Mint, whitelist, wallet | Mintear, lista blanca, billetera | Mintar, lista branca, carteira | Mint, whitelist, dompet | Минт, вайтлист, кошелёк | 铸造, 白名单, 钱包 |
| Skill, contract, quest and battle names (Tackle, Timber Baron, The Gauntlet...) | Translate them the way monster-battle games name moves and bouts | Translate them the way monster-battle games name moves and bouts | Translate them the way monster-battle games name moves and bouts | Translate them the way monster-battle games name moves and bouts | Translate them the way monster-battle games name moves and bouts |
