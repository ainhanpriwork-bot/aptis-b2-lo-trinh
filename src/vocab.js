/* Từ vựng theo chủ đề — DO TRỢ LÝ SOẠN theo yêu cầu người học (không có trong tài liệu gốc).
   Mỗi chủ đề: kw = từ khoá để gắn với đề Viết / Speaking / Listening; w = "từ|nghĩa|ví dụ". */
const VOCAB = [
{id:'events', name:'Câu lạc bộ, sự kiện & tình nguyện', kw:/club|event|sự kiện|volunteer|tình nguyện|member|organi|manager|charity|community|tổ chức/i, w:`
member|thành viên|I have been a member of the club for two years.
join|tham gia|I want to join the music club.
organize|tổ chức|The club will organize a concert next month.
event|sự kiện|The event was a great success.
volunteer|tình nguyện viên|I would like to be a volunteer at the festival.
suggestion|đề xuất, gợi ý|I have some suggestions for the club.
manager|người quản lý|I am writing to the manager of the club.
attract|thu hút|We need to attract more young members.
take part in|tham gia vào|Many people took part in the activity.
membership fee|phí thành viên|The membership fee is quite cheap.
disappointed|thất vọng|I was disappointed to hear the news.
look forward to|mong chờ|I look forward to hearing from you.
improve|cải thiện|The club should improve its website.
encourage|khuyến khích|We should encourage people to join.
announcement|thông báo|I read the announcement on the website.`},
{id:'feel', name:'Cảm xúc & ý kiến', kw:/feel|cảm xúc|opinion|quan điểm|debate|tranh luận|cười|beauty|đẹp|thử thách|challenge/i, w:`
over the moon|rất vui sướng|I was over the moon when I passed the test.
on cloud nine|vô cùng hạnh phúc|She was on cloud nine on her wedding day.
nervous|hồi hộp, lo lắng|I felt nervous before the interview.
excited|háo hức|We were excited about the trip.
relaxed|thư giãn|I feel relaxed when I listen to music.
proud|tự hào|My parents were proud of me.
upset|buồn bực|He was upset because he lost his phone.
grateful|biết ơn|I am grateful for my friends' help.
in my opinion|theo ý kiến của tôi|In my opinion, reading is important.
agree|đồng ý|I totally agree with you.
disagree|không đồng ý|I disagree with this idea.
advantage|lợi ích, ưu điểm|One advantage of the internet is speed.
disadvantage|bất lợi|A disadvantage is that it is expensive.
meaningful|ý nghĩa|It was a meaningful experience for me.
memorable|đáng nhớ|It was the most memorable day of my life.`},
{id:'picture', name:'Tả tranh (Speaking Part 2–3)', kw:/tranh|picture|describe|ảnh/i, w:`
in the foreground|ở phía trước bức tranh|In the foreground, there is a little girl.
in the background|ở phía sau bức tranh|In the background, I can see some trees.
on the left|bên trái|On the left, a man is reading a newspaper.
on the right|bên phải|On the right, there is a big window.
in the middle|ở giữa|In the middle of the picture, there is a table.
it seems that|có vẻ như|It seems that they are very happy.
I guess|tôi đoán là|I guess they are a family.
smile|cười mỉm|Everyone is smiling at the camera.
outdoor|ngoài trời|They are having an outdoor party.
indoor|trong nhà|This is an indoor activity.
atmosphere|bầu không khí|The atmosphere looks warm and friendly.
casual clothes|quần áo thường ngày|They are wearing casual clothes.
both pictures|cả hai bức tranh|Both pictures show people travelling.
whereas|trong khi đó|The first picture is noisy, whereas the second is quiet.
similar|giống nhau|The two pictures are quite similar.`},
{id:'story', name:'Kể chuyện trải nghiệm (Speaking Part 4)', kw:/kể|lần|gộp|experience|story/i, w:`
experience|trải nghiệm|It was an unforgettable experience.
happen|xảy ra|It happened about six months ago.
at that time|vào lúc đó|At that time, I was a student.
at first|lúc đầu|At first, I felt a little nervous.
in the end|cuối cùng|In the end, we won the competition.
deal with|giải quyết, đối phó|I tried my best to deal with the problem.
challenging|đầy thử thách|The trip was quite challenging.
try my best|cố gắng hết sức|I always try my best at work.
lesson|bài học|I learned a valuable lesson.
achievement|thành tựu|Winning the prize was a big achievement.
in a hurry|vội vàng|I was in a hurry to catch the bus.
get lost|bị lạc|We got lost in the forest.
unforgettable|không thể quên|It was an unforgettable holiday.
look back on|nhìn lại|When I look back on that day, I smile.
valuable|quý giá|It was a valuable experience.`},
{id:'family', name:'Gia đình & bạn bè', kw:/family|gia đình|mẹ|bố|con|vợ chồng|friend|bạn|relationship|người già|grandparent/i, w:`
relative|họ hàng|I visit my relatives during Tet.
get on well with|hoà thuận với|I get on well with my sister.
spend time with|dành thời gian với|I like spending time with my family.
close friend|bạn thân|She is my close friend from high school.
take care of|chăm sóc|My mother takes care of my grandparents.
support|ủng hộ, hỗ trợ|My family always supports me.
generation|thế hệ|Different generations have different ideas.
childhood|tuổi thơ|I had a happy childhood.
the elderly|người cao tuổi|We should respect the elderly.
get together|tụ họp|My family gets together every weekend.
share|chia sẻ|I share everything with my best friend.
grow up|lớn lên|I grew up in a small village.
look after|trông nom|I look after my younger brother.
in common|điểm chung|We have a lot in common.
bond|sự gắn kết|Cooking together creates a strong bond.`},
{id:'food', name:'Ăn uống & nhà hàng', kw:/food|cooking|ăn|bếp|nấu|restaurant|nhà hàng|meal|cà phê|coffee|vỉa hè|bánh/i, w:`
delicious|ngon|The food at that restaurant is delicious.
home-cooked meal|bữa ăn nhà nấu|I prefer home-cooked meals.
eat out|ăn ngoài|We often eat out at the weekend.
recipe|công thức nấu ăn|My mum taught me her recipe.
ingredient|nguyên liệu|Fresh ingredients are important.
healthy|tốt cho sức khoẻ|I try to eat healthy food.
fast food|đồ ăn nhanh|Fast food is cheap but unhealthy.
street food|đồ ăn đường phố|Vietnam is famous for street food.
menu|thực đơn|Could I see the menu, please?
order|gọi món|We ordered noodles and spring rolls.
service|sự phục vụ|The service was slow.
taste|vị, nếm|The soup tastes great.
spicy|cay|I don't like spicy food.
snack|đồ ăn vặt|Children love snacks.
vegetarian|người ăn chay|My friend is a vegetarian.`},
{id:'travel', name:'Du lịch & phương tiện', kw:/travel|du lịch|car|ô tô|xe|bus|tàu|máy bay|train|plane|journey|chuyến đi|cycling|xe đạp|walking|đi bộ|lạc|holiday|vacation|trip|lạc đà/i, w:`
journey|chuyến đi (hành trình)|The journey took five hours.
destination|điểm đến|Da Lat is a popular destination.
public transport|giao thông công cộng|I usually use public transport.
book a ticket|đặt vé|I booked a ticket online.
luggage|hành lý|My luggage was very heavy.
sightseeing|ngắm cảnh, tham quan|We went sightseeing in Hanoi.
tourist attraction|điểm du lịch|The museum is a famous tourist attraction.
convenient|tiện lợi|Motorbikes are convenient in Vietnam.
traffic jam|tắc đường|There was a terrible traffic jam.
abroad|nước ngoài|I want to travel abroad one day.
explore|khám phá|I love exploring new places.
local culture|văn hoá địa phương|Travelling helps me learn local culture.
delay|trì hoãn|The flight was delayed for two hours.
passenger|hành khách|The bus was full of passengers.
on foot|đi bộ|I go to school on foot.`},
{id:'nature', name:'Thiên nhiên & hoạt động ngoài trời', kw:/nature|outdoor|garden|vườn|núi|rừng|biển|sông|sa mạc|camping|leo núi|forest|beach|mountain|picnic|công viên|park|animal|động vật|ngựa|rắn|khỉ|cá heo|hiking|cỏ|hoa|cây/i, w:`
scenery|phong cảnh|The scenery was breathtaking.
fresh air|không khí trong lành|I love the fresh air in the countryside.
hiking|đi bộ đường dài|We went hiking in the mountains.
camping|cắm trại|Camping by the lake was fun.
wildlife|động vật hoang dã|The forest is full of wildlife.
peaceful|yên bình|The village is very peaceful.
riverside|bờ sông|We had a picnic on the riverside.
landscape|cảnh quan|The landscape is green and beautiful.
climb|leo|They climbed to the top of the mountain.
adventure|cuộc phiêu lưu|It was an exciting adventure.
pet|thú cưng|I have a pet dog.
feed|cho ăn|The children are feeding the horses.
grow|trồng|My father grows vegetables in the garden.
amusement park|công viên giải trí|We went to an amusement park.
get close to nature|gần gũi thiên nhiên|Camping helps us get close to nature.`},
{id:'sport', name:'Thể thao & tập luyện', kw:/sport|thể thao|exercise|fitness|gym|bóng|tennis|chạy|run|tập|cổ vũ|trận đấu|chèo|nhảy|team|đội/i, w:`
work out|tập thể dục|I work out at the gym three times a week.
stay fit|giữ dáng, khoẻ mạnh|Swimming helps me stay fit.
team sport|môn thể thao đồng đội|Football is a popular team sport.
individual sport|môn thể thao cá nhân|Tennis is an individual sport.
match|trận đấu|We watched the match on TV.
cheer|cổ vũ|The fans cheered loudly.
competition|cuộc thi|She won the swimming competition.
coach|huấn luyện viên|Our coach is very strict.
injury|chấn thương|He had a knee injury.
stadium|sân vận động|The stadium was full of fans.
teamwork|làm việc nhóm|Football teaches teamwork.
energy|năng lượng|Exercise gives me more energy.
jogging|chạy bộ|I go jogging every morning.
warm up|khởi động|Always warm up before you run.
score a goal|ghi bàn|He scored a goal in the last minute.`},
{id:'health', name:'Sức khoẻ & giấc ngủ', kw:/health|sức khỏe|sức khoẻ|sleep|ngủ|nutrition|tired|bác sĩ|khuyết tật/i, w:`
healthy lifestyle|lối sống lành mạnh|A healthy lifestyle is important.
get enough sleep|ngủ đủ giấc|Students should get enough sleep.
stress|căng thẳng|Exams cause a lot of stress.
tired|mệt|I feel tired after work.
balanced diet|chế độ ăn cân bằng|Eat a balanced diet with vegetables.
habit|thói quen|Reading before bed is a good habit.
stay up late|thức khuya|I often stay up late to study.
rest|nghỉ ngơi|You need to rest after a long day.
mental health|sức khoẻ tinh thần|Music is good for mental health.
recover|hồi phục|It took me a week to recover.
headache|đau đầu|Too much screen time gives me a headache.
energetic|tràn đầy năng lượng|I feel energetic in the morning.
disabled people|người khuyết tật|Disabled people can play many sports.
medicine|thuốc|Take this medicine twice a day.
check-up|khám sức khoẻ|I have a health check-up every year.`},
{id:'music', name:'Âm nhạc & lễ hội', kw:/music|nhạc|concert|piano|guitar|ca sĩ|lễ hội|festival|singer|song|melody|hát/i, w:`
concert|buổi hoà nhạc|We went to a pop concert last night.
singer|ca sĩ|She is my favourite singer.
band|ban nhạc|The band played very well.
lyrics|lời bài hát|The lyrics of this song are meaningful.
melody|giai điệu|I love the melody of this song.
instrument|nhạc cụ|Can you play any instruments?
classical music|nhạc cổ điển|My father enjoys classical music.
modern music|nhạc hiện đại|Young people prefer modern music.
live performance|biểu diễn trực tiếp|A live performance is more exciting.
headphones|tai nghe|I listen to music with headphones.
festival|lễ hội|The music festival lasted three days.
audience|khán giả|The audience clapped loudly.
relax|thư giãn|Music helps me relax.
taste in music|gu âm nhạc|We have the same taste in music.
dance|nhảy, khiêu vũ|Everyone was dancing at the party.`},
{id:'art', name:'Nghệ thuật, bảo tàng & lịch sử', kw:/art|nghệ thuật|museum|bảo tàng|triển lãm|design|history|lịch sử|cổ|ancient|photo|chụp ảnh|photography|vẽ|drawing|painting|literature/i, w:`
exhibition|triển lãm|We visited an art exhibition.
painting|bức tranh|The painting is very colourful.
artist|nghệ sĩ, hoạ sĩ|He is a famous artist.
gallery|phòng trưng bày|The gallery is free on Sundays.
historical|thuộc về lịch sử|Hue has many historical places.
ancient|cổ kính|We visited an ancient temple.
creative|sáng tạo|Art helps children be creative.
take photos|chụp ảnh|I love taking photos of nature.
photographer|nhiếp ảnh gia|She wants to be a photographer.
statue|bức tượng|There is a big statue in the park.
culture|văn hoá|Museums help us understand culture.
inspire|truyền cảm hứng|The paintings inspired me.
design|thiết kế|I like the design of this building.
traditional|truyền thống|Ao dai is a traditional dress.
heritage|di sản|Ha Long Bay is a world heritage site.`},
{id:'media', name:'Phim, TV & truyền thông', kw:/film|movie|cinema|phim|rạp|tv|television|tivi|series|podcast|video|news|báo|actor|diễn viên|program/i, w:`
cinema|rạp chiếu phim|We went to the cinema on Friday.
action film|phim hành động|I love action films.
comedy|phim hài|Comedies always make me laugh.
series|phim bộ|I am watching a Korean series.
actor|diễn viên|He is a talented actor.
plot|cốt truyện|The plot was very interesting.
ending|cái kết|The ending was surprising.
character|nhân vật|The main character is very brave.
channel|kênh|I watch the news on this channel.
programme|chương trình|This programme is for children.
advertisement|quảng cáo|There are too many advertisements on TV.
entertainment|giải trí|TV is a cheap form of entertainment.
stream|xem trực tuyến|I stream movies at home.
review|bài đánh giá|I read reviews before watching a film.
documentary|phim tài liệu|I learned a lot from the documentary.`},
{id:'books', name:'Sách, đọc & viết', kw:/book|sách|reading|đọc|writing|viết|writer|novel|thư|letter|literature|english|language|ngôn ngữ|tiếng anh/i, w:`
novel|tiểu thuyết|I am reading a detective novel.
author|tác giả|Nguyen Nhat Anh is my favourite author.
fiction|truyện hư cấu|I prefer fiction to science books.
e-book|sách điện tử|E-books are cheap and light.
paper book|sách giấy|I still love paper books.
library|thư viện|I borrow books from the library.
knowledge|kiến thức|Reading gives us knowledge.
imagination|trí tưởng tượng|Stories improve children's imagination.
vocabulary|từ vựng|Reading helps me learn new vocabulary.
fluent|trôi chảy|I want to speak English fluently.
practise|luyện tập|I practise English every day.
handwriting|chữ viết tay|A handwritten letter is more personal.
recommend|giới thiệu, gợi ý|Can you recommend a good book?
borrow|mượn|Can I borrow your dictionary?
chapter|chương|I read one chapter every night.`},
{id:'tech', name:'Công nghệ & Internet', kw:/technology|computer|công nghệ|internet|online|máy tính|email|điện tử|game|smart|app|social media|cyber|digital|robot|data|điện thoại/i, w:`
social media|mạng xã hội|Teenagers spend hours on social media.
device|thiết bị|Smartphones are useful devices.
download|tải xuống|I downloaded a new app.
online shopping|mua sắm trực tuyến|Online shopping saves time.
access|truy cập|We can access information easily.
connect|kết nối|The internet connects people around the world.
screen time|thời gian dùng màn hình|Too much screen time is bad for eyes.
addicted to|nghiện|Some children are addicted to games.
cyberbullying|bắt nạt trên mạng|Cyberbullying is a serious problem.
privacy|quyền riêng tư|We should protect our privacy online.
user|người dùng|The app has millions of users.
search for|tìm kiếm|I search for information on Google.
video call|gọi video|I video call my parents every week.
update|cập nhật|Update your phone regularly.
convenient|tiện lợi|Online learning is very convenient.`},
{id:'shopping', name:'Mua sắm & tiền bạc', kw:/shopping|mua|cửa hàng|siêu thị|market|chợ|mall|money|tiền|tiết kiệm|đắt|financial|price|quà|gift|spending/i, w:`
go shopping|đi mua sắm|I go shopping with my mother.
supermarket|siêu thị|The supermarket is near my house.
local market|chợ địa phương|Vegetables are fresher at the local market.
shopping mall|trung tâm thương mại|The new shopping mall is huge.
price|giá cả|Prices are higher in the city.
expensive|đắt|This jacket is too expensive.
cheap|rẻ|Street food is cheap and tasty.
discount|giảm giá|There is a 20% discount today.
save money|tiết kiệm tiền|I am saving money for a laptop.
spend money on|tiêu tiền vào|I spend a lot of money on books.
afford|có đủ tiền mua|I can't afford a new car.
customer|khách hàng|The shop has many customers.
budget|ngân sách|I plan my budget every month.
gift|món quà|I bought a gift for my mum.
receipt|hoá đơn|Please keep your receipt.`},
{id:'fashion', name:'Thời trang & quần áo', kw:/fashion|thời trang|trang phục|quần áo|clothes|vest|outfit|dress|váy|đồ/i, w:`
outfit|bộ trang phục|She is wearing a beautiful outfit.
fashionable|hợp thời trang|Young people want to look fashionable.
casual|thường ngày|I prefer casual clothes.
formal|trang trọng|You should wear formal clothes to the interview.
suit|bộ vest|He is wearing a black suit.
style|phong cách|I like her style.
trend|xu hướng|This colour is the new trend.
comfortable|thoải mái|These shoes are very comfortable.
brand|thương hiệu|It is an expensive brand.
match|hợp với|The bag matches her shoes.
second-hand|đồ cũ|I sometimes buy second-hand clothes.
designer|nhà thiết kế|She wants to be a fashion designer.
hoodie|áo hoodie|My favourite piece of clothing is a hoodie.
try on|mặc thử|Can I try on this jacket?
uniform|đồng phục|Students wear uniforms at school.`},
{id:'work', name:'Công việc & kinh doanh', kw:/work|job|business|công việc|văn phòng|phòng họp|phỏng vấn|interview|career|công nhân|đầu bếp|marketing|kinh doanh|customer|productivity|nghề|project|dự án/i, w:`
colleague|đồng nghiệp|My colleagues are very friendly.
career|sự nghiệp|I want a career in marketing.
interview|phỏng vấn|I had a job interview yesterday.
salary|lương|The salary is quite high.
experience|kinh nghiệm|This job needs two years of experience.
deadline|hạn chót|We must finish before the deadline.
meeting|cuộc họp|The meeting starts at 9 a.m.
project|dự án|Our team finished the project on time.
teamwork|làm việc nhóm|Teamwork is very important at work.
soft skills|kỹ năng mềm|I want to improve my soft skills.
company|công ty|He works for a big company.
customer service|dịch vụ khách hàng|Good customer service keeps customers happy.
busy|bận rộn|I was very busy last week.
promote|quảng bá; thăng chức|We need to promote our new product.
work from home|làm việc tại nhà|Many people work from home now.`},
{id:'edu', name:'Giáo dục & học tập', kw:/education|school|trường|học|college|university|giáo|lớp|study|course|khóa học|kỹ năng|skill|teacher|student|thư viện|library|thi|exam/i, w:`
course|khoá học|I am taking an English course.
subject|môn học|Maths is my favourite subject.
assignment|bài tập lớn|I have to finish my assignment tonight.
exam|kỳ thi|I passed the exam.
degree|bằng cấp|She has a degree in economics.
graduate|tốt nghiệp|I will graduate next year.
online learning|học trực tuyến|Online learning saves travel time.
classmate|bạn cùng lớp|My classmates are very kind.
knowledge|kiến thức|Teachers share their knowledge.
concentrate|tập trung|I can't concentrate in a noisy place.
revise|ôn bài|I revise my lessons every evening.
skill|kỹ năng|Learning new skills is useful.
scholarship|học bổng|She won a scholarship to study abroad.
seminar|hội thảo|I attended a seminar about marketing.
improve|cải thiện|I want to improve my speaking.`},
{id:'home', name:'Nhà cửa & nơi ở', kw:/home|house|nhà|apartment|living|phòng khách|dọn|beautiful homes|housing|ban công|hàng xóm|neighbour/i, w:`
apartment|căn hộ|I live in a small apartment.
neighbour|hàng xóm|My neighbours are very helpful.
living room|phòng khách|We watch TV in the living room.
furniture|đồ nội thất|We bought new furniture.
decorate|trang trí|We decorate our house for Tet.
housework|việc nhà|I help my mother with the housework.
spacious|rộng rãi|The house is bright and spacious.
cosy|ấm cúng|My bedroom is small but cosy.
balcony|ban công|I grow flowers on my balcony.
rent|thuê|Renting a house in the city is expensive.
modern building|toà nhà hiện đại|There are many modern buildings in my city.
old building|toà nhà cũ|Old buildings have history.
move house|chuyển nhà|We moved house last year.
quiet|yên tĩnh|My neighbourhood is quiet.
clean up|dọn dẹp|We clean up the house every Sunday.`},
{id:'city', name:'Thành phố & nông thôn', kw:/city|thành phố|countryside|nông thôn|urban|đường|traffic|cầu|ven biển|regional|development|town|village|làng|đô thị/i, w:`
city centre|trung tâm thành phố|The city centre is always busy.
countryside|nông thôn|Life in the countryside is peaceful.
crowded|đông đúc|The streets are very crowded.
noisy|ồn ào|The city is too noisy for me.
skyscraper|nhà chọc trời|There are many skyscrapers in HCM City.
facilities|cơ sở vật chất|Cities have better facilities.
cost of living|chi phí sinh hoạt|The cost of living is high in big cities.
pollution|ô nhiễm|Air pollution is a big problem.
local people|người dân địa phương|The local people were very friendly.
develop|phát triển|My hometown has developed a lot.
bridge|cây cầu|They are building a new bridge.
dynamic|năng động|HCM City is the most dynamic city.
village|làng|My grandparents live in a small village.
convenient|tiện lợi|Living in the city is convenient.
quality of life|chất lượng cuộc sống|Parks improve the quality of life.`},
{id:'env', name:'Môi trường', kw:/environment|môi trường|pollution|ô nhiễm|recycle|climate|plastic|farming|trồng|green|xanh|rác|energy/i, w:`
environment|môi trường|We must protect the environment.
pollution|sự ô nhiễm|Pollution harms our health.
recycle|tái chế|We recycle paper and plastic.
plastic bag|túi nhựa|Avoid using plastic bags.
reduce waste|giảm rác thải|We can reduce waste at home.
climate change|biến đổi khí hậu|Climate change is a global problem.
save energy|tiết kiệm năng lượng|Turn off the lights to save energy.
eco-friendly|thân thiện môi trường|Bicycles are eco-friendly.
reuse|tái sử dụng|I reuse glass jars.
plant trees|trồng cây|Our school plants trees every year.
rubbish|rác|Don't throw rubbish on the street.
emission|khí thải|Cars produce harmful emissions.
protect|bảo vệ|Education helps people protect nature.
public awareness|nhận thức cộng đồng|We need to raise public awareness.
green space|không gian xanh|Cities need more green spaces.`},
{id:'weather', name:'Thời tiết & mùa', kw:/weather|thời tiết|mưa|nắng|season|mùa|lạnh|storm|bão/i, w:`
weather|thời tiết|The weather is lovely today.
sunny|nắng|It is sunny and warm.
rainy|mưa|It was rainy all day.
cloudy|nhiều mây|It is a bit cloudy today.
windy|nhiều gió|It is windy near the sea.
storm|bão|The storm delayed our plans.
temperature|nhiệt độ|The temperature is about 25 degrees.
cool|mát mẻ|Autumn is cool and pleasant.
freezing|lạnh cóng|It was freezing in the mountains.
humid|ẩm ướt|Summer in Hanoi is hot and humid.
season|mùa|My favourite season is autumn.
forecast|dự báo|The forecast says it will rain.
pleasant|dễ chịu|The weather is pleasant in spring.
umbrella|cái ô|Take an umbrella with you.
heavy rain|mưa to|Heavy rain caused floods.`},
{id:'science', name:'Khoa học & tương lai', kw:/science|khoa học|thí nghiệm|research|nghiên cứu|discover|scientist|future|tương lai|invent|phát minh/i, w:`
scientist|nhà khoa học|She became a scientist because of her curiosity.
research|nghiên cứu|Scientists do research in laboratories.
laboratory|phòng thí nghiệm|They work in a laboratory.
experiment|thí nghiệm|We did an experiment in class.
discover|khám phá|They discovered a new medicine.
invention|phát minh|The phone is a great invention.
in the future|trong tương lai|In the future, robots will do housework.
artificial intelligence|trí tuệ nhân tạo|Artificial intelligence is changing our lives.
curious|tò mò|Children are curious about everything.
result|kết quả|The results were surprising.
solve a problem|giải quyết vấn đề|Science helps us solve problems.
progress|sự tiến bộ|We have made great progress.
benefit|lợi ích|Technology brings many benefits.
develop|phát triển|They developed a new app.
space|vũ trụ|I want to learn about space.`},
{id:'society', name:'Xã hội & chính trị', kw:/politics|chính trị|society|xã hội|government|chính phủ|law|luật|rule|election|bầu cử|vote/i, w:`
government|chính phủ|The government should build more parks.
society|xã hội|Education is important for society.
election|cuộc bầu cử|Many young people voted in the election.
vote|bỏ phiếu|Everyone over 18 can vote.
law|luật|We must follow the law.
break a rule|phạm luật|I once broke a rule by accident.
citizen|công dân|Good citizens help their community.
equal|bình đẳng|Men and women should have equal chances.
responsibility|trách nhiệm|Protecting nature is our responsibility.
problem|vấn đề|Traffic is a big problem in big cities.
solution|giải pháp|Education is the best solution.
policy|chính sách|The new policy helps students.
opportunity|cơ hội|Young people have more opportunities now.
take part|tham gia|Women take part in politics more now.
respect|tôn trọng|We should respect different opinions.`}
].map(s=>({...s, w: s.w.trim().split('\n').map(l=>{ const [en,vi,ex]=l.split('|'); return {en:en.trim(), vi:(vi||'').trim(), ex:(ex||'').trim()}; })}));
