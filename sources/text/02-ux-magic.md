Veen  tEL  ROSENBERG 

UX  MAGIC 

t 

+ 

+ 

t 

Poe heleE  LR  O  S'E  N’B  E  RG 

UX  MAGIC 

es “\\  INTERACTION  DESIGN 
‘gy FOUNDATION 

Dedication 

To my graduate  students  at SJSU for continuously  challenging me  while  I was  developing  and 
teaching  IxD  courses  to  refine  and  codify  the  methodology  leading  up to this  book.  To  Hila 
and Marika  in particular  for your  literature  review  and  research  support. 

To  Jeff Johnson  for his  detailed  and thoughtful  review  of an  early manuscript  draft.  His 
many  suggestions  improved  both  the  accuracy  and  effective  communication  of vital  but 

often  hard-to-express  ideas. 

To  Rikke  Friis  Dam  at the  Interaction  Design  Foundation  for her  editorial  support  and 

guidance. 

To  Mike  Wiklund,  my  dear  college  friend  who  shared  with  me  the  original  MatchDog 

design brief he invented  many  years  ago  for his  own  UX classes  at Tufts  University. 

To  David  Delp,  the  outstanding  graphic  designer  whom I partnered  with  on  many  of the 

product  design  examples  shown  that  demonstrate  an  integrated  system  of graphic  and  IxD 

language. 

And  most  importantly  to my wife  of 40+  years,  Bettina,  for her constant  support  of this 
project  AND  the  application  of her  professional  editing  skills  to  refine,  polish  and  clarify 
every  sentence  you  are  about  to read. 

Daniel  Rosenberg 

San Jose California 

DEDICATION 

I 

About  the Author... 

Daniel  Rosenberg  is  a  prominent  UX  designer,  author  and  educator,  whose  career  in  the 
design  field  has  spanned  over  four  decades.  He  is  credited  with  inventing  many  of  the 

common  design patterns  used in GUIs  today.  In 1990,  he published  Human  Factors  in Product 

Design—the  first  textbook  to  bring  Human  Factors  Engineering  to  the  consumer  market. 

In addition,  for over  18 years  he was  the  global  UX  “design  executive”  at two  of the  world’s 

largest software  companies,  Oracle  and SAP.  Currently  at the post-corporate  career  phase, he 

splits his time  between  UX consulting  at rCcDOUX.com,  teaching  at San Jose State  University, 

writing  for Interactions  Magazine  and various  board  memberships,  including  the Interaction 

Design  Foundation.  In May of 2019,  Dan  received  the ACM  SigCHI  Lifetime  Practice  award  for 

his numerous  technical  and  leadership  contributions  to the HCI  field. 

Table  of Contents 

Dedication sccc.oecortccie 

cet teste  ice  eee  eee il 

PLOT ACE secscccacésveeurodioagucnsnsnurcedéoherstnas 

ones qnisesoe tie mana imma V 

FOLE  WOT  aii  NN ene vii 

AUG ACICY i -sivseccstvurtscoucertstsonoauseurcatesepmrtantsesemearicanrssiiee 

een  ae 1 

TOOL Y..disnceis.tiautiacn 

tects. ieee  a  tah 

9 

| Ef a1  (ROR 

er Seri men = ws Se one riape heey  Le 2h 

GSLGIDUIV TAY ses svekveceasissboartadeceneecolgste 

rte te tee sere ae oe a ome 33 

Visualization:....i2633.. 

oe  eee 65 

FTO Wortesessescncdh cccusersaccteces  ners este 

tise  ta  ate ea 162 

(FAT iepdnnca\  paeanedeceetenseees  aeensios  acct 

189 

BIG PANCO  Tet stersccensrasvcesctesretseng 

er nent  ee 270 

TVA CDN sens  cceiccastecessot  ce 

Ratals  eyes.  vebsteacseseyencee  ee  eee 321 

{STS  2:  scans  scatecns rracdssstvacauincecGeavcedn 

cere tee 354 

Preface 

Please  allow  me  to set  some  expectations  up front... 

This is NOT a full life cycle UX book.  It is laser-focused  on the practice of interaction 
design  (IxD).  The  reader  is assumed  to  be  familiar  with  the  purpose  and  activities 
which  comprise  the discovery,  synthesis,  ideation,  execution  and validation  stages  of the 
iterative  product  design  life  cycle.  This  book  is directly  applicable  to  the  synthesis, 
ideation  and  execution  stages. 

The  discovery  stage  includes  ethnographic  user  research  and  requirements 

engineering.  It leads  to  UX  artifacts  such  as  personas,  journey  maps,  user  stories 

and more.  Validation  can  occur  many  times  in the life cycle,  so  it is not  really accurate 

to  call  it a  stage.  It first  occurs  with  early  mockups  or  clickable  prototypes  in  the 

ideation  stage.  In the  execution  stage,  it can  occur  with  working  code  in the usability 

lab  or  with  live  testing  in  the  field.  Discovery  and  validation  are  important.  Doing 

both  well  is necessary,  but  not  sufficient  for success.  You  don’t  need  to be an  expert 

in  discovery  or  validation  techniques  to  master  the  material  in this  book.  However, 

like  safe  sex,  you need  to be clear  on  their  goals  and mechanics. 

My goal for this  book  is to  strengthen  the weakest  link  in the  HCI  field  (and product 

process),  which,  in my  opinion,  has  always  been  the  practice  of interaction  design. 

This  goal  will  only  be  achieved  when  you,  dear  reader,  level  up  and  then  not  only 

practice  this  Magic  IxD  approach  but  help  spread  the  method  broadly  among  your 
peers.  If you  believe,  please  evangelize.  If you  don’t,  please  write  your  own  book  on 
how to do it better  and  share  it with  all of us. 

You  should  read  the  chapters  sequentially.  Each  one  builds  cumulatively  upon  the 
knowledge  that  preceded  it. 

Keep  this  book  (electronic  or  print)  close  at  hand.  Once  you  master  the  approach, 
you  will  find  yourself  returning  to  it as  a reference  manual  as  you  attack  each  new 
design  challenge  with  precision  and force. 

And...  a practice  opportunity  is provided  by the Interaction  Design  Foundation  (IDF). 

Practice  as  you  read.  No  one  ever  became  a  competent  designer  by reading  books 

UX  MAGIC 

or  attending  lectures  by rock  star  experts.  You  need  to  apply  the  knowledge  you 
gain in actual  projects  to master  your  craft.  Additional  materials  and templates  are 
available  on  the  IDF  website  to  enable  you  to  execute  a parallel  design  project  step 
by step while  you  read  this  book.  You  can  create  your  own  version  of the  MatchDog 
case  study  I use  throughout  the  book  to  illustrate  the  core  concepts.  Just  follow  the 
sidebars  regarding  which  IxD  artifact  to create  when.  The case  study in the book will 
scaffold  your  first  attempt  to apply the method  you’re learning. 

- 

Practice  after  you’ve  finished.  Once  you  have  completed  this  book  and  the  first 
practice  project,  you  can  work  on a second  case  study  project.  It involves  web  and 
mobile  IxD  (with  an  AR  component)  for  a  Rock  and  Roll  Museum.  This  second 

time,  you  will  generate  the  whole  design  from  scratch.  You  could  choose  to  do  it as 

a  student  team  project.  Through  the  IDF  mentorship  program,  you  may  be  able  to 

arrange  to work  with  an  expert  who  can  review  and  help you  refine  your  design  at 

each  step  of the  process.  If you  become  an  expert  in  the  method  yourself,  please 

sign up to mentor  others. 

- 

Add  to  your  portfolio.  Feel  free  to  add  both  practice  projects  to  your  portfolio. 

Include  comprehensive  documentation  of  your  synthesis  and  ideation  steps,  not 

just the  resulting  prototype.  You  will  be  surprised  at how  amazed  employers  are  to 

learn  about  this  method.  Hundreds  of my grad students  have  told  me  this  after  they 

entered  the  workforce.  Many  have  taught  this  method  to  the  UX  team  they joined. 
They  leveled  up  their  entire  organization.  You  too  will  soar  above  the  other  job 
candidates  when  you  can  demonstrate  this  level  of expertise. 

Daniel  Rosenberg 

San Jose State  University,  Human  Factors  Engineering  Program 
& rCDO  UX Consulting  LLC 

Foreword 

BY  JEFF  JOHNSON 

The  title  Dan  Rosenberg  chose  for this  book,  “UX Magic”,  is quite  clever:  it’s basically  a sly 
inside  joke. 

UX  designers  are  often  considered  by others  in  the  computer  industry  as  magicians. 
They  collect  the  requirements  for  a  digital  product  or  service,  then  go  into  a  dark  room, 
think  deeply,  and...  shazam!  out  pops  a  design,  fully  formed.  How  they  do  it is magical, 
mysterious,  and  inexplicable,  based  on  their  “talent”  and  “intuitions”.  If they  have  great 

talent  and  good  intuitions,  the  design  will  be  good  and  will  probably  succeed,  like,  say, 

Apple’s  iPhone.  If they have  little  talent  and poor  intuitions,  the design will  not  be good and 

probably  won’t  be successful,  like,  say,  Google  Glass.  If the  designer’s  talents  and  intuitions 

lie somewhere  in the middle,  the design will be mediocre  and will  only succeed  if it has little 

or no  competition,  like, say,  many  enterprise  applications. 

But the truth  is that  good UX design  doesn’t  work that way.  It is not magical,  mysterious, 

or  inexplicable.  It  is  not  based  only  on  whether  a  designer  has  talent  and  good  intuition. 

Good  UX  design  follows  methods  that  can  be  explained,  taught,  and  most  importantly, 

learned. 

Dan  knows  this,  having  designed  many  successful  digital  products  and  services  in his 
professional  career.  Now  a professor  charged  with  teaching  students  how  to  do UX  design, 
Dan  decided  it was  time  to explode  the myth that  UX design  is magical  and  inexplicable. 

In this  sense,  Dan  is the Penn  & Teller  of UX Design.  Penn  & Teller  are  master  magicians, 
or  rather,  anti-magicians.  They show  us  how magic  tricks  work,  breaking  them  down  step- 
by-step  and  explaining  the  physical  and  psychological  mechanisms  by which  “magic” 
tricks...  trick  us.  In  doing  so,  Penn  &  Teller  don’t  ruin  our  enjoyment  of  “magic”;  they 
actually  make  us  appreciate  it more.  Furthermore,  they  show  us  how  to  perform  “magic” 
tricks,  so  if we  want  to and we  practice  as  much  as  they have, we  can  perform  “magic”  too. 
That’s  what  Dan  has  done  with  this  book.  He  is  the  anti-magician  of UX  design.  He 
shows  us  that  UX  design  is, in fact,  not  magic.  He  explains  how  to  design a digital  product 
or service  that  provides  value  to its users,  does  not  impede,  annoy,  or  frustrate  them,  and  is 
likely to succeed  in its marketplace.  He lays it all out,  step by step,  layer by layer.  He explains 
the alternatives  where  they exist. 

VIII 

UX  MAGIC 

Perhaps  most  importantly,  Dan’s  book  ties  together  many  steps  and  components  of UX 
design  that  are  too  often  explained  in isolation.  How  do you ensure  that  a conceptual  design 
minimizes  learning  and  cognitive  complexity  while  meeting  user  requirements?  How  do 
you  take  a design  from  a conceptual  model  (objects,  attributes,  actions)  to wireframes,  flow 
diagrams,  and  visual  screen  designs?  What  are  the  available  design  patterns,  how  are  they 
hierarchically  organized,  and  how  do  they  fit  into  conceptual  design,  screen  design,  and 
flow design?  How  do UX style guides  fit—or  not  fit—into  this process? 

So...  Dan’s  title  “UX  Magic”  is, as  I said,  an  inside  joke.  The  whole  point  of the  book  is 

that  the  “magic”  of UX  design  is in fact  not  magic  at all.  Read  the book  and  let Dan  explain 

the magic  of UX design to you. 

Jeff Johnson  teaches  Computer  Science  at the University  of San  Francisco.  He is author  of GUI 

Bloopers,  Web  Bloopers,  GUI Bloopers  2.0,  and  Designing  with  the Mind  in Mind.  He is co-author 

of Conceptual  Models  and Designing  User Interfaces for an Aging Population. 

CHAPTER  1 

Audacity 

It takes  conviction  to  title  a user  experience  design  book  that  stands  solidly  on  a cognitive 
science  foundation  as  “Magic.”  The  exact  words  used  by the  well-known  HCI  (human- 
computer  interaction)  elder  who  attended 
my Xerox 
PARCpresentationwere,  “congratulations 
on the audacity.”  I was  deeply moved by his insight.  I believe  it was  intended  as  acompliment, 
but I am  not  100%  sure.  It was  delivered  in a friendly tone  of voice, but perhaps with  a snarky 
hint  of Silicon  Valley irony as  well. 

The  famous  science  fiction  author  Arthur  C.  Clarke  wrote,  “Any  sufficiently  advanced 

technology  is  indistinguishable  from  magic.”  He  expanded  upon  this  point  with  what  is 

known  as  Clark’s  First  Law  for  predicting  the  future’.  It states,  “When  a distinguished  but 

elderly  scientist  states  that something  is possible,  he is almost  certainly  right.  When  he states  that 

something  is impossible,  he is very probably  wrong.” 

I stand  behind  “UX  Magic”  as  an  appropriate  title  because  the  degree  of empowerment 

provided  to  those  who  master  the  method  will  be  at  least  a  10X  improvement  in  their 

problem-solving  capability,  design  skill  and  delivery  speed.  Whether  you’re a practicing 

designer  or  emerging  design  student,  it can  move  you  from  being  just  another  UX  (user 

experience)  journeyman  foot  soldier  to  a Star  Wars  Jedi  (the good  kind),  to borrow  another 

science  fiction  reference. 

The  Magic/Jedi  skill  level  is the  minimum  required  to  successfully  bring  a new  product 
to  market  on  the  first  try.  Foot  soldiers  just  devolve  into  the  Darwinian  loop  of multi-year 
A/B testing  of suboptimal  designs  while  a better  design  invariably  steals  their market  away. 

The  Magic  skill  level  is also  a precondition  to  lead  the  successful  reinvention  of large 
legacy systems.  “It is possible...”  (says the elder)  to yield a staggering  reduction  in complexity 
without  reducing  functional  scope.  Legacy  systems  are  notorious  for  poor  usability.  They 
contain  an  excessive  number  of screens  that  primarily  execute  “put and  get” operations  to 
a  relational  database.  In  fact,  some  of the  earliest  of these  enterprise  systems  had  unique 
screens  for the create,  update  and delete  actions  of every  application  object type.  These  early 
UIs  relied  on  only two  widgets—the  table  and  the  form.  There  were  better  design  patterns 
and  methods  available  at  the  time.  They  were  ignored,  unknown  to  the  foot  soldiers  of 
the  day.  This  yielded  systems  with  thousands  of  screens  containing  no  choreographed 

2 

UX  MAGIC 

experience  flow  supporting  task  completion.  Sequencing  screens  into  a  logical  task  order 
was  left  “as  an  exercise  to  the  reader.”  Each  subsequent  step  required  a  redundant  search 
screen  to  re-locate  the  object  of  interest  in  order  to  maintain  task  context.  They  were 

horrible  to learn  and  inefficient  to  use. 

Audacity  Without  Proof is Just Arrogance 

I therefore  offer  you  two  big-picture  proof points.  Many  detailed  proof points  will  follow  in 
each  chapter.  The  Magic  metamorphosis  of two  legacy  systems  into  modern  experiences  is 

documented  in FIGURES  1A and 1B below.  The first case  is from  a former  employer where  I was 

the  UX  SVP,  and  the  second  comes  from  a  recent  medical  product  consulting  engagement 

where I filled  the role  of UX architect. 

FIGURE  1A  documents  two  iterations  of  a  large  enterprise  customer  relationship 

management  (CRM)  application.  The  move  from  the  first  generation  to  the  second  utilized 

the  same  back-end  technology  with  a new  HTML  UI.  The  move  to  the  third  generation 

involved  transition  to  the  cloud  with  fewer  legacy  constraints.  You  can  see  from  both  the 

design  of the  screens  and  the  reduction  in total  screen  count  the  degree  of simplification 

achieved  in each  iteration. 

AUDACITY 

3 

1000’s  of screens 

100’s  of screens 

10’s  of screens 

Figure  1a:  CRM  functionality  from  1000’s  to  fewer than  100  screens 

For  truth  in  disclosure,  the  final  version  had  only  about  80%  of the  functional  scope 

of  the  legacy  1000+  screen  version.  Within  that  missing  20%  resided  a  combination  of 

functions  that  either  were  no  longer  commercially  relevant  or  no  mainstream  customer 

cared  about.  Their  removal  from  scope  was  an  act  of product  management  bravery,  not  UX 

design,  which  substantially  contributed  to better  usability. 

The  method  used  to  achieve  these  remarkable  results  is  something  which  UX 
professionals  in  any  software  industry  sector  can  replicate.  FIGURE  1B  documents  another 
proof point,  the  modernization  of an  electronic  medical  records  (EMR)  experience.  Its  user 
personas  span  the  entire  clinical  team,  from  doctors  to  the  front  desk  clerk  who  greets 
you  and  schedules  appointments.  The  degree  of  simplification  in  both  screen  count  and 
navigation  fluidity  were  even  better  than  the  previous  CRM  example  as  measured  by both 
lab and field  usability  testing. 

4 

UX  MAGIC 

ae ae 

Before 

After 

Figure  1b:  EMR  redesign  improvement  using  the  UX  Magic  method 

Just  compare  these  two  before  and  after  screenshots.  Which  do  you  think  millennial 

doctors  would  find  delightful  to  use? Which  one  will  the  hospital  chief  medical  officer  and 

chief information  officer  agree  to purchase  today? 

UX Magic will  teach  you the interaction  design  (IxD)  method  used by both  design  teams 

to  minimize  cognitive  complexity  and  rapidly  arrive  at  a highly  usable  design.  Moreover, 

these teams  delivered  an elastic  UX design that can  growin future releases  while minimizing 

complexity  and  avoiding  the dreaded  effects  of “feature  creep  syndrome.” 

These  are  but  two  of  many  examples.  I could  include  many  more  spanning  a  40- 
year  design  career,  a  combined  18  of which  was  spent  leading  UX  at  two  of the  world’s 
largest  software  companies,  Oracle  and  SAP.  What  you  are  about  to  learn  is reproducible. 
I have  taught  it, and  many  UX  teams  have  reliably  used  this  method  to  deliver  similar 
transformations  at  additional  organizations  in  many  sectors.  Among  them  are  consumer 
companies  (for example,  realtor.com)  and  enterprise  companies  such  as  Informatica,  Tibco 
and  FICO.  It has  also  been  used  at medical  companies  such  as  Varian  Medical  Systems  and 
WellDoc.  These  are  just  a  few  I can  mention.  You  can  successfully  use  it, too.  That’s  the 
important  point to take  away. 

AUDACITY 

B 

What’s  in  a Name? 

Voltaire,  the  famous  French  philosopher  said,  “If you  wish  to  converse  with  me,  define  your 
terms.”  Although  these  important  terms  where  utilized  in the  preceding  937  words,  a short 
detour  to  respect  the  advice  of this  18-century  genius  is appropriate  now.  The  following 
terminology  appears  throughout  this book.  These  terms  are  not  interchangeable.  They have 
all suffered  much  abuse  in the professional  and lay press.  Each has a specific  meaning.  When 
I use  them,  this  is what  I mean  to say. 

Human-computer  interaction  (HCI)  is  a  broad  collection  of  models,  theories, 
guidelines  and  methods  for  both  design  and  research  directed  at  understanding 
how  people  interface  with  technology,  independent  of form  factor?.  Form  factors 

can  include  computer  screens,  phones,  automotive  telematics,  robots  or a little 

smart  speaker.  The  broad  scope  of HCI  covers  hardware  and  software  as  well  as  the 

various  styles  of interactions  ranging  from  direct  manipulation  to  conversational 

experiences. 

User  experience  (UX)  encompasses  all  aspects  of  a  person’s  interaction  with  a 

company,  its  brand  and  the  products/services  it produces?.  This  includes  discovery 

of  the  product  (e.g.,  app  stores),  purchase,  training,  usage,  interoperability  with 

other  products  and  decommissioning  when  its usefulness  has  reached  an  end. 

Interaction  design  (IxD)  is  the  shaping  of  digital  artifacts  for  people  to  use’, 

integrating  both  the  functional,  aesthetic  and  emotional  perspectives.  It  is  one  of 

many  specialization  practice  areas  under  the broader  umbrella  of delivering  a “User 

Experience.” 

User  interface  (UI)  refers  to the tool  libraries,  front-end  code  and  standards. 

Human  Factors  (Engineering)  is  a  body  of knowledge,  data  and  principles  about 
human  characteristics,  capabilities  and  limitations  in  relation  to  machines,  jobs 
and  environments.  Its  practice  draws  heavily  from  the  fields  of  psychology  and 
physiology  to  reduce  human  error,  increase  productivity  and  comfort  as  well  as  to 
enhance  safety. 

A full list of abbreviations  for other  technical  terms  is provided  at the  end  of the book. 
FIGURE  2  visualizes  the  inclusion  of IxD  within  the  overarching  scope  of UX  practice 
and where  you  might  sit in it. The  diagram  highlights  eight skill  areas  relevant  to the  field. 
The  amorphous  shapes  in the  center  can  represent  any  given  person’s  skills.  Some  people 
are  generalists  and  might  approximate  a  medium-sized  circle  in  the  middle.  Others  are 

6 

UX  MAGIC 

specialist  experts  reaching  to the outer  edge of one  or more  slices. 

Interaction  Design 

LOT  re  op, 

Human  Factors  _  4, 
| 

(Haptics) 

? 

“Usability  (Lab) 

Prototyping 

\ 

\ 

| Ethnography 
|  (Field) 

j 

Requirements  “Ss 
Engineering 

: 

ss 

. 

Visual  Design 

of  Front  End 

Coding 

Figure  2:  Eight specializations  within  user  experience 

Some  versions  of this  diagram have  as  many  as  16 dimensions  and would  include  design 

leadership,  strategy  and  UX  management  as  well.  When  you  interview  for  a  UX  position, 

any competent  hiring  manager  will  be mentally  drawing  this  graph while  you  present  your 

portfolio. 

The  interaction  design  slice  of the diagram  will be our  focus  for the next  eight chapters. 
To be fair,  it also  includes  a bit of visual  design  relevant  to how  interactions  are  presented. 
The  other  specialization  areas  are  important,  too.  I mean  them  no  disrespect.  Yet  while 
necessary,  without  great  interaction  design  they  are  collectively  insufficient  to  secure 
product  success. 

I started  teaching  interaction  design  at San  Jose  State  University  (in the heart  of Silicon 
Valley)  in 2012.  I was  surprised  to find  that  the  conceptual  model  design  approach  used  by 
many  practitioners  I have  worked  with  was  neither  common  knowledge  nor  adequately 
covered,  if even  mentioned  at  all,  in  the  HCI  textbooks  available  to  me  as  an  instructor. 

AUDACITY 

7 

Therefore,  I immediately  embarked  on  the creation  of a pedagogy  to teach  this powerful  IxD 
technique.  After  half a decade  of content  refinement  based  on  the  insightful  feedback  of my 
wonderful  graduate  students,  we  now  share  the Magic  with  you  and  invite  you  to  routinely 
perform  the impossible  as  well. 

8 

UX  MAGIC 

References 

1 

Wikipedia  (2019)  Clarke’s  three  laws,  https://en.wikipedia.org/wiki/Arthur_C.  Clarke 

2  Shneiderman  et  al.  (2018)  Designing  the  User  Interface,  Strategies  for Effective  Human- 

Computer  Interaction,  6" edition,  Pearson  Pub.  New  York. 

3  Norman  D. & Nielsen,  J. (2019)  The Definitions  of User Experience  (UX) http://www.nngroup. 

com/articles/definition-user-experience/ 

4,  Lowgren,  J. (2019)  Interaction  Design  brief  introduction.  Interaction  Design  Foundation 

Encyclopedia.  https://www.interaction-design.org/literature/book/the-encyclopedia- 

of-human-computer-interaction-2nd-ed/interaction-design-brief-intro 

CoAPTER  2 

Theory 

The  Epic Failure  Phone  Call 

Many of  my  UX consulting engagements  begin witha  panic phone call from former colleagues 
dating back through my 30-year  tenure  as  UX head  of Borland,  Oracle  and SAP.  The caller has 
recently  taken  an  executive  position  at  a  new  company  as  the  chief  product  officer,  chief 
engineer  or  CEO.  Most  are  enterprise  or  consumer  tech  companies  with  over  $1 billion  in 

annual  revenue. 

The phone-call  origin story is always  the same.  The company  has launched  anewversion 

of their  “cash  cow”  product  into  their  large  install  base.  And...  surprise,  the  customers  hate 

the  new  UX!  Sometimes  they  threaten  to  sue,  but  most  often  they  refuse  to  upgrade  until 

a  better  experience  is  available.  They  see  no  value  in  the  upgrade  and  fear  a  significant 

productivity  loss  if they migrate  to  it. They also  start  evaluating  competitive  solutions  as  a 

potentially  less-traumatic  alternative  to the impending  upgrade.  The previously  responsible 

executive  has exited  the company  with  a decent  severance  package,  and my former  colleague 

has been  brought  in to remediate  the situation. 

What  the  executives  who  call  all  have  in  common  is that  in prior  positions  they  were 
supported  by  a  UX  organization  capable  of  systems-level  problem  solving,  not  just 
incremental  improvement.  These  C-level  buddies  of mine  are  invariably  stunned  to  learn 
that  this  caliber  of UX  practice  is not  yet  the  industry  norm.  It was  clearly  not  the  case  in 
their  new  employer’s  R&D  (research  and development)  organization. 

Because  of  my  history  with  these  executives,  all  pleasantries  and  the  usual  step  of 
feeling  out  the  consultant  are  bypassed.  They  withhold  nothing  in  sharing  their  current 
predicament  with  me.  They  are  30  days  away  from  a  scheduled  presentation  to  the  board 
of directors.  The  title  of the  slide  deck  I assist  in preparing  is always  a variant  of the  “What 
Went  Wrong  and How  to Fix It” theme.  They need  the content  for the what  and the how slides. 
The  basic  consulting  activity  is quite  straightforward.  Anyone  who  has  taken  a few  HCI 

classes  can  do it: 

1.  Review  the design  artifacts,  from personas  through wireframes. 

10 

UX  MAGIC 

2.  Identify what  is missing  or  technically  incorrect  based  on  HCI  principles. 
3.  Run the legacy and poorly reviewed  new  release  versions  side by side to quantify  the 

usability  decrement. 

Document  the  systemic  interaction  and  graphic  design  issues. 

Testify that  the customer  complaints  are  indeed  valid. 

et Consolidate  the above  into  a report. 

7.  Submit  an  invoice  for your  time  attached  to the  report. 

However,  to  earn  the  big consulting  money,  you  must  go  one  step  further.  You  need  to 
diagnose  the root  cause  and be able  to prescribe  a treatment  so  they can  avoid  the mistakes 
of the past if the company  can  survive  long enough  to afford  the expensive  do-over. 

Diagnosis—Interaction  Design  Failure 

Compared with startups,  these large companies  have a solid  grasp  of customer  requirements. 

They  achieved  success  by having  a  first-to-market  advantage  in  their  product  niche  and 

then  grew  rapidly in a vacuum  free  of competition.  Their  legacy user  experience  is primitive 

like  the  “before”  examples  from  the  previous  chapter.  Their  legacy  user  population  learned 

to  cope  with  it despite  numerous  usability  issues.  They had  no  alternative  at  the  time.  The 

legacy version’s  captive  audience  of IT workers  tolerate  it, but they certainly  don’t  appreciate 

it. When the legacy version  was  introduced,  the users’  expectations  were  based  on  a Motorola 

flip phone,  not  their brand-new  iPad  Pro. 

To  their  credit,  the former  C-level  executive  (to be clear,  the  one  who  was  fired  with  the 
nice  severance  package,  not  my buddy  calling  for help)  recognized  that  the  legacy  product 
was  no  longer financially  sustainable.  That  is a fancy way  of saying  so  old and  ugly that new 
customers  could  not  be  found  to  purchase  it.  They  strategically  invested  in  an  expensive 
multi-year  replacement  project.  This  included  moving  from  an  on-premise  application 
installation  to  a  cloud  deployment  configuration.  The  cost  of  creating  a  totally  new  UX 
during  any  re-platforming  engineering  effort  is  automatically  accounted  for  in  the  R&D 
budget.  Both  the  back-  and  front-end  code  must  be  reimplemented.  The  company  is free 
from  the  constraints  of the  past.  Hallelujah—bells  of joy are  ringing.  The  team  can  now 
create  an  entirely  new  experience  built  on  a modern  architecture  and  utilize  the  latest  free 
open-source  UI toolkits  to speed  up their  effort. 

This  scenario  is THE  GOLDEN  OPPORTUNITY  for the UX team  to deliver  maximum  value 

THEORY 

12 

for both  users  and the company’s  shareholders. 

And...  sadly,  they  blow  the  opportunity  and  risk  destroying  a  precariously  perched 
company.  The  root  cause:  no  conceptual  design,  suboptimal  design  pattern  selection 
and  confusing  task  flow  in  the  new  version,  usually  topped  with  a  sauce  of  mediocre 
graphic  design.  Their  so-called  “design  phase”  was  guided  by a blend  of diva  inspiration, 

commonsense  intuition  and  emotional  argument,  not  science.  The  result:  poor  usability, 

reduced  productivity,  angry  customers,  layoffs  as  revenue  declines  and  a lot  of blame  and 

finger-pointing  in unpleasant  corporate  meetings  while  the ship continues  to sink. 

Another  diagnostic  characteristic  of these  epic failures  is that  the  client  leadership  can 

describe  the  user-centered  design  (UCD)  process  shown  in  FIGURE  3A  or  another  logical 

variation  of it. 

Plan 

Research 

User-Centered 
Design 

Measure 

UX  Magic Zone 

Figure  3a:  UCD  practice  diagram  highlighting  the  UX  Magic  zone 

12 

UX  MAGIC 

These  design  process  diagrams  come  in  every  shape  and  color  imaginable.  Hugh 
Dubberly  compiled  a  book  of more  than  100  of them  which  you  can  download  from  his 
website’.  My favorite  was  provided  by Tim  Brennen  circa  1990  and  is shown  in  FIGURE  3B. 
You  can  laugh,  but it will shortly become  a relevant  prop  in our  narrative. 

oN 

1S 

Figure  3b:  Inspiration,  Intuition  and  Argument  process  diagram  (by Brennen) 

Returning  to our  story line now...  The  R&D  organization  could  not  only describe  the UCD 

process  accurately;  they  also  believed  they  followed  it correctly.  The  evidence  I evaluated 

suggests  that  within  their  design  process  (synthesis,  ideation  and  execution  stages)  FIGURE 

3B  was  their  actual  road  map.  The  mismatch  between  the  perceived  process  and  the  actual 

process  exacerbates  their  shock  at the poor  outcome.  It also  made  it easy to scapegoat  the UX 

team  for the disaster.  There  was,  no  doubt,  contributory  negligence  among  all stakeholders. 

Then  everyone  is in a hurry to redo the UX while  the clock is ticking  and the competition, 

with  only  a  marginally  better  design,  is gaining  market  share.  That  means  bad  times  for 

them  but a good time  to raise  your consulting  fee if you  can  save  their  ship from  sinking. 

Infection  or  Inoculation 

Following  the discovery  stage,  the  ideation  stage begins  no  matter  what  process  diagram you 
claim  to  follow.  It is viewed  as  a  “magical”  time  when  the  “creatives”  start  to  intuitively 
sketch  proposals  on  whiteboards  based  on  their  prior  personal  experience  as  both  users 
and  designers.  They  begin  to  articulate  screen  layouts  and  flows  envisioning  experience 
alternatives.  This informal  generative  approach is often predicated  on the flawed assumption 
that  all  new  designs  are  simply  mashups  of existing  products.  In  fact,  the  Google  Sprint 
methodology  incorporates  a “bring your favorite  UX design example”  into  its generative  day 
2 instructions  irrespective  of these  examples’  domain  applicability  or  usability. 

This  is both  wrong  and  lazy.  Religious  adherence  to  the  intuitive  mashup  philosophy 
manifests  in  the  Frankenstein  effect,  where  the  parts  never  coalesce  together  into  a 
coherent  whole.  This  is the common  pathology  found  in the root  cause  of IxD failures.  And... 

THEORY 

13 

you  can  always  trace  it to  the  same  point  in time.  Infection  takes  place  on  day one  of the 
ideation  stage.  The  ideation  phase  (aka  beginning  of design)  is  the  make-or-break  point 
for every  product.  Every  downstream  R&D  activity  either  amplifies  or  attempts  to  mitigate 
faults  introduced  from  this  point  forward.  It  is  also  the  time  to  inoculate  the  process  to 
proactively  prevent  the disease. 

Instead  of jumping  immediately  from  diagnosis  to treatment  regarding  the scenario  of 
the product  birth  defect  described  above,  please bear  with  me  for two  short  snippets  of HCI 
history.  They establish  the  clinical  validity  of the  forthcoming  treatment  plan embodied  in 
this book.  What  is more,  it would  be disrespectful  to our  HCI  founders  not  to take  a moment 
and acknowledge  their contribution  to laying the IxD foundation  from which  the cure  stems. 

Clinical  Lesson  1—Cognitive  Science 

Little  has  changed  in  humans’  perceptual  and  cognitive  abilities  since  the  emergence  of 

computers  except,  perhaps,  that  digital  natives  are  better  at  multi-tasking.  However,  one 

thing  that  has  not  changed  in  millennia  is  how  humans  learn  and  comprehend  spoken 

language. 

Two  cognitive  science  threads  related  to  linguistics  underpin  the  conceptual  model 

methodology: 

Language  is the basis  of conscious  human  thought??. 

Language  structure  impacts  human  cognitive  load‘. 

The  last  point  is  independent  of  HCI.  Natural  languages  with  many  ambiguities  and 
redundancies  in  word  meaning  are  hard  to  learn.  Languages  with  more  compact  syntax 
(grammar)  and  consistent  semantics  (meaning)  are  easier  to learn. 

Here  is a redundancy  quiz for you  that  exemplifies  the  linguistic  impact  on  UX without 

even  showing  you  a single  screen. 

Does  the word  “train”  mean  a form  of transportation  or  to  teach  a repetitive  behavior  to 

your  dog? 

Without  the  surrounding  natural  language  sentence,  we  can’t  determine  the  intended 
meaning.  It is ambiguous.  Now,  if the word  “train” were  used within  a UI menu  to mean  both 
transportation  and  teach  in the  same  or  different  screens,  there  would  be both  a problem  in 
redundancy  and  potential  ambiguity.  In  a  computer-to-human  conversation,  there  is less 
surrounding  context  than  ina  natural  language.  So...  our  cognition  fails  us  in this  quiz,  and 

14 

UX  MAGIC 

the  best  we  can  do  is guess.  This  is why  careful  conceptual  grammar  construction  is the 
foundation  of quality  IxD. 

The  first  interaction  design  guidelines  were  derived  from  Cognitive  Psychology  research 
conducted  in the  late  1960s  and  early  1970s.  Consistency  was  a common  theme  in all these 
UX  guidelines**.  One  focus  of this  research  was  on  understanding  the  mental  model  users 
brought  into,  or  developed  through,  their  usage  of physical  and  digital  devices.  This  charge 
was  led  by Don  Norman,  who  noted  that  consistency  between  the  analog  world  and  the 
digital world  helped  users  infer what  to do and facilitated  learning  new  technology’®. 

Clinical  Lesson  2—Human  Factors 

IxD  emerged  as  a sub-discipline  within  user  experience  in the  1970s.  Since  then,  waves  of 
hardware  and  software  innovation  have  expanded  the  pallet  of technologies,  form  factors 
and  interface  styles  we  utilize  to  compose  experiences  (aka  digital  artifacts).  The  product 

domains  served by these experiences  expanded from a handful  of early professional military, 

scientific  and  financial  applications  to  billions  of people  perpetually  engaged  with  their 

smart  phones.  Today,  we  use  digital  artifacts  to maintain  social  contact,  communicate  and 

perform business,  technical  and creative  tasks  well beyond  the scope  of those  imaginable  at 

the beginning  of the computer  industry. 

Unfortunately,  this  common  lens  for the  current  state  of IxD  only describes  the  cosmos 

as  we  see  it in front  of us.  We  need  to  go back  to  the  Big Bang  to  rediscover  what  has  been 

forgotten  along the journey.  The  treatment  is an  ancient  medicine  when  measured  against 

the technology  time  scale. 

A  concurrent  HCI  evolutionary  branch  emerged  from  the  field  of  human  factors 
engineering  (ergonomics).  Initially,  human  factors  focused  on  reducing  both  the  physical 
and  mental  load  on  humans  in industrial  work  and  combat  in order  to minimize  errors  and 
accidents.  The  first  book  on  applying  human  factors  engineering  to  consumer  products 
was  published  by William  Cushman  and  myself  in  19919.  This  small  detail  provides  full 
disclosure  regarding  my  professional  DNA  and  any  bias  that  comes  with  it.  I continue  to 
propagate  this  line  of DNA  at  San  Jose  State  University  in the  heart  of Silicon  Valley  as  an 
HFE  (Human  Factors  and  Ergonomics)  program  faculty  member  and  now  globally  via  this 
book. 

When  human  factors  engineering  was  first  applied  to  computer  systems,  it was  often 
referred  to  as  Cognitive  Ergonomics”.  One  focus  area  that  quickly  emerged  was  developing 
engineering  tools  and  predictive  usability  models.  The  goal was  to reduce  human  error  and 
increase  user  productivity  with  the  rapidly  evolving  landscape  of digital  artifacts  that  had 

THEORY 

15 

screens  and  keyboards  attached.  These  weren’t  all  general-purpose  computer  terminals. 
Some  of the  first  touch-screen  interfaces  I designed  were  for  photocopiers  and  medical 
blood  analyzers. 

The goals of cognitive  ergonomics  were: 

Creating  systems  that placed the lowest  mental  burden  on  users; 

* 

* 

Minimizing  the chance  of errors  while  maximizing  user  productivity;  and 

Automating  interface  coding based  on  HCI  principles  and best practices. 

Cognitive  ergonomics  recognized  a  relationship  between  command  and  display 
patterns  (color,  fonts  and  layout)  used  in  early  computer  screens  and  the  mental  burden 
(complexity)  that  was  placed  on  the  user.  Quantifying  this  complexity  led  to  the  notion 

of interaction  grammar  as  a  dependent  variable  for  experimental  measurement  and  as  a 

design tool  for defining  new  systems.  Grammar  defines  the syntax  of any language,  natural 

or  programmatic.  The  limited  and  emerging  interaction  modalities  of the  day were  quickly 

recognized  to  represent  a  new  type  of  language  through  which  humans  and  computers 

communicated.  Through  the  lens  of  linguistic  structure,  interface  complexity  could  be 

modeled  and  predicted  in advance. 

I was  first  introduced  to  the  UX  grammar  concept  while  attending  the  IFIP  Interact 

conference  in London  in 1984 through work presented by Robert  Spence and Mark Apperley. 

Seminal  work  on  task-action  grammar  modeling  was  published  by Phyllis  Reisner’?%  at 

IBM  as  early as  1979.  Important  research  contributions  on  grammar  as  a design  tool  in HCI 

spanned  more  than  two  decades  451617181920,  So,  it was  not  a  fringe  idea!  It was  mainstream 

when  I entered  the field—early,  but not  at the beginning. 

The  correlation  between  grammar  and  complexity  was  well  understood  and  leveraged 
by the  inventors  of the  graphical  user  interface  (GUI)  at Xerox  Parc  in 1980”.  They  used 
this knowledge  together with  the concept  of direct  manipulation  to bring digital technology 
into  the mainstream. 

To paraphrase  Sir Isaac  Newton,  “We are  standing  on  the shoulders  of giants”4,  the giants 
who  invented  HCI  as we  live  it today.  UX Magic was  conceived  from  the combination  of these 
founding  contributions  in Cognitive  Science  and  Human  Factors  Engineering...  plus a bit of 
imagination  and a lot of red wine. 

16 

UX  MAGIC 

Treatment—IxD  Grammar  Design 
Spoken  languages  consist  of nouns,  verbs,  adjectives  and  adverbs.  An  adjective  modifies  the 
state  of a noun.  The way these  four  types  of words  are  assembled  into  sentences  defines  the 
grammar  of a spoken  language.  The  same  is true  for the creation  of computer  programming 
languages,  GUIs  and conversational  experiences  (chatbots). 

We  can  map  natural  linguistic  structure  directly  to on-screen  digital  artifacts  as  shown 

in TABLE  1. 

Natural  Language 

IxD  Grammar 

Example 

Action 

Color (Yellow) 

Table  1:  Natural  Language  to  IxD  grammar  mapping 

Please  look  at  the  simple  graphical  interface  example  in  FIGURE  4  below.  It  will  help 

you  visualize  the  mapping  in  TABLE  1.  Here  we’ve  broken  down  the  functionality  into  an 

observable  set  of objects  that  the  user  can  manipulate  via  actions  they  select  to  create  or 

transform  the  graphical  objects.  Moreover,  objects  have  a  set  of attributes  the  user  may 

alter. 

In  a  classic  direct  manipulation-style  GUI,  actions  are  presented  in  pulldown  menus 

and the  objects  are  represented  in the window  canvas  area  as  geometric  shapes.  Text  is just 
a special  case  of a shape.  The  color  attribute  selection  is presented  in a dialog box  once  the 
context  (an object)  has been  selected  in the canvas  area. 

Grammar 

Actions 

Objects 

Attributes 

Paste  in Place 

Paste  and  Match  Style 
Duplicate  and  Maintain 
Delete 

Menu 

Canvas 

Inspector  Dialog  Box 

Figure  4:  Actions,  objects  and  attributes  in a  GUI  drawing  program 

Many patterns  can  be used  to visualize  objects,  actions  and  attributes.  In this  example, 

THEORY 

ING 

a pulldown  menu,  a canvas  window  anda  dialog box  are  used.  A lengthy  chapter  on  design 
patterns  appears  later  in  this  book.  But  let’s  not  get  distracted  with  it now.  We  need  to 
complete  the  IxD  grammar  discussion.  If we  don’t  do  a  good  job on  the  grammar,  we  are 
screwed,  and  our  decisions  on  pattern  selection  won’t  save  us. 

We  can  explain  the grammar  of the simple  drawing  interaction  in detail  as  follows: 

The user  can  manipulate  an  object,  for example,  a box object.  In our  natural  language, 
the box object is a noun. 

The  user  can  take  action  on  the  object.  For  example,  he  or  she  can  act  to  copy,  cut 
or  paste  the  box  object.  In our  natural  language,  we  categorize  actions  like  these  as 
verbs. 

The  object has a set  of attributes  which  the user  can  adjust.  For  example,  the user  can 

choose  to  make  the  box  object  yellow,  green  or  blue.  They  can  change  its  size  and 

location.  In our  natural  language,  we’ve  categorized  these  color,  shape  and  position 

values  as  adjectives.  They describe  the possible  presentation  states  of the box  object. 

Hidden  would  also  be a legitimate  state.  Even  when  not visible,  the box still  exists  in 

the program. 

The  specific  design  patterns  used  to  visualize  the  objects,  actions  and  attributes  are 

independent  of the underlying  conceptual  grammar.  In a conversational  UX, there would be 

no  visualization  at all; meanwhile,  in a touch  UX,  actions  may be invoked  through  gestures, 

not  menus  and  mouse  clicks.  Later  GUI  evolutions  introduced  the  “right-mouse-button” 

menu  creating  a  localized  control  containing  frequently  used  actions.  The  menu  pattern 
remained,  but  it was  positioned  dynamically  next  to  the  object  location  in the  canvas  area. 
Whether  the  cut  action  is  invoked  via  a  global  menu,  a  local  menu,  the  keyboard,  a  voice 
command  or a gesture  is immaterial  to the sovereignty  of the grammar. 

However,  not  all  grammars  are  equally  usable.  Science  shows  us  that  inconsistencies 
increase  cognitive  load.  That  is why consistency  has  been  a core  principle  in HCI  guidelines 
from  the very beginning.  This  can  be illustrated  with  a word  processing  application  example 
with which  all readers  will be familiar. 

Word  processing  applications  contain  a set  of universally  recognized  objects  such  as 
a  document,  a  page,  a  paragraph,  a  sentence,  as  well  as  words  and  individual  characters. 
These  objects  are  carried  over  from  the  first  books  humans  created  centuries  ago.  The 
actions  available  to  support  composition  include  the  ubiquitous  cut,  copy,  paste  and  print. 
The  object  attributes  that  can  be  manipulated  in  writing  include  alignment,  font,  color 

18 

UX  MAGIC 

and  case.  Pre-GUI  word  processors  were  haphazard  in their  mapping  of actions  to  objects, 
leading  to significant  inconsistencies  and  redundancies  in action  names  and their  keyboard 
mappings.  They were  difficult  to learn  and inefficient  to use. 

A hypothetical  example  of a  poor-quality  word  processor  IxD  grammar  appears  below 

in TABLE  2. Objects  are  listed  in the first  column.  Actions  go across  the top of the grid. 

Actions 

Duplicate 

Paste 

Stamp 

Print 

Publish 

Objects Paragraph 

Table  2: Sparse  conceptual  grammar  example  with  many  exceptions 

We  can  call  this  suboptimal  grammar  design  sparse  because  it is full  of holes,  like  a 

chunk  of Swiss  cheese.  This  illustration  also  demonstrates  inconsistencies  caused  by using 

different  terminology  (“remove”  and  “cut”)  for  functionally  identical  actions.  The  table 

describing  this  grammar  is much  larger than necessary.  It would  be painful  to learn  and  use 

a word  processor  with  menus  and keys based  on  this  grammar. 

By contrast,  a hypothetically  perfect  dense  grammar  is shown  below  in TABLE  3.  There 

are  no  holes  (exceptions),  and  action  terminology  is rigidly  consistent  across  the  full  set  of 

objects. 

Objects Paragraph 

Actions 

Table  3: A perfectly  dense  symmetrical  and  consistent  grammar  example 

While  it  is  obvious  that  the  dense  grammar  matrix  is  smaller,  size  alone  grossly 
understates  the  magnitude  difference  in  cognitive  load  imposed  upon  the  user  between 
the  sparse  and  dense  alternatives.  In  a  highly  consistent  conceptual  model  grammar, 
the  cognitive  load  is  proportional  to  the  sum  of the  Actions  +  Objects  that  the  user  must 
comprehend.  In the  sparse  matrix,  cognitive  load  is proportional  to the number  of Actions  x 
Objects. 

Therefore,  complexity  grows  exponentially  as  inconsistencies  in  grammar  are 

THEORY 

19 

introduced!  See  FicurRE  5.  The  goal  of conceptual  model-based  IxD  is to help you  minimize 
complexity  at the synthesis  and  ideation  stage  of your  design  and to maintain  that  simplicity 
throughout  the execution  stage,  while  you choose  design patterns  and define  user  flow logic. 

Dense  matrix:  Load  on  human  memory  =  Actions  + Objects 

Remove 

Copy 

Duplicate 

Paste 

Stamp 

Print 

Publish 

merearnen 

load 
Cognitive 

Functionality 

load 
Cognitive 

Functionality 

Figure  5:  Exponential  growth  in cognitive  load  from  weak  grammar 

Got  those  object-action  complexity  cost  calculations  memorized?  It is just grade  school 

arithmetic.  Add versus  multiply  is a sufficient  representation  for now.  There  will  be a whole 

chapter  dedicated  to the nuances  of grammar  definition  coming  soon. 

But  the theory is not  complete  yet. Where  do attributes  fit into  the complexity  equation? 

The  human  brain  remembers  things  in  one  of  two  ways—recognition  or  recall. 

Recognition  is when  you  see  a map  and you  can  identify the neighborhood  and  street  names 

or at least  the city. Recall  is when  you can  draw  the map  on  a blank  sheet  of paper  from  long- 

term  memory.  For  the  record,  you  don’t  need  to  align the  map  to true  north  to get credit  for 

recalling  it in my class. 

Your  brain’s  ability  to  recognize  is significantly  greater  than  its  ability  to blindly  recall 
items.  This  is  another  important  fact  that  makes  the  conceptual  model  design  approach 
even  more  effective.  Remembering  the  attributes  of each  object  poses  a lower  incremental 
burden  on  our  brains  in visual  interfaces  for several  reasons. 

1.  As  humans,  we  are  outstanding  at  pattern  recognition  and  can  encode  multiple 
attribute  dimensions  for any object type. For example,  we  recognize  dogs as  a species 
when  we  encounter  them  even  though  they  have  hundreds  of unique  attributes  in 

20 

UX  MAGIC 

their  appearance.  We are  so  good at this that we  can  determine  that  a given animal  is 
a dog even  though we  have  never  encountered  that  specific  breed before. 

2.  Ina  GUl  attributes  are  visually  presented  in  the  context  of a  selected  object.  That 
provides  a  huge  boost  by limiting  the  number  of options  we  need  to  understand 
to  only those  we  can  see.  A popup  dialog  or  floating  palette  displays  the  allowable 
attribute  values  that  can  be  changed.  In  so  doing,  it  limits  the  demands  of 
remembering  to only recognition. 

Therefore,  in a graphic  user  interface  design  attributes  don’t  add  enough  load  to bother 
including  them  in  the  calculations.  The  same  is  not  true  for  conversing  with  a  chatbot. 
In  a conversational  UX,  remembering  multiple  attributes  is much  harder.  This  is because 
the  list  of attribute  choices  must  be  presented  serially  via  spoken  words.  These  words  are 

stored  in either  long-term  or  short-term  (if recently  announced)  memory.  In order  to affect 

an  attribute  value  change  within  a verbal  flow,  the  brain  can  only  use  recall  capabilities. 

Unfortunately,  the.visual  hint  supplied  by  the  average  GUI  cannot  be  provided  by that 

annoyingly  clever  little  smart  speaker  you  just  bought—well,  at  least  not  until  someone 

invents  a low-cost  holographic  display  chip. 

Why, Where  and  When... 

I have  utilized  the  IxD  grammar-based  approach  throughout  a four-decade  career  to design 

many  successful  commercial  products,  invent  new  design  patterns  and  mentor  others  to 
improve  their  design  skills.  It  is  a powerful  and  effective  method  grounded  in  cognitive 
science.  Most  importantly,  it is  a systems-level  approach  that can  scale  to tackle  the content 
challenges  of any software  domain. 

The  reason  the  tool  is so  powerful  is that  it provides  a  reproducible  synthesis  method 
to  bridge  the  gap  between  product  requirements  and  initial  design  proposals.  Once  you 
master  the  method,  you  can  apply  it iteratively  during  the  ideation  and  execution  Stages.  It 
works  equally well  for clean  sheet  or incremental  scope  designs.  This  approach  yields  initial 
designs  with  a higher degree  of usability by default  because  it can  forecast  the consequences 
of alternative  designs  at  the  inception  point,  which,  of course,  is  the  most  efficient  and 
effective  time  to explore  and make  changes. 

Okay,  so  where  in the  construction  of your  design  specifications  should  you  apply  the 
method?  The  answer  is in all  of them.  UX  Magic  is a systems-level  technique.  You  can  and 
must  apply the conceptual  model  design method  from  the foundational  grammar  definition 
all the way  through  your  polished,  high-fidelity  mockups.  It also  can  guide  how you  create 

TREORY 

21 

and/or  utilize  UI  style guides. 

When  you  use  the  UX  Magic  method,  you  also  accelerate  the  design  process  to  achieve 
both  speed  and  quality.  This  stands  in  stark  contrast  to  brute-force  dependence  on 
endless—and  expensive—cycles  of A/B comparison  testing.  Tweak  and  test,  often  referred 
to  as  “design  Darwinism”,  is not  a sustainable  approach.  It is  a widely  perpetuated  myth, 
just like  the  previously  dispelled  myth  that  intuition  is an  adequate  guide  for  invention”®. 
UX  foot  soldiers  use  A/B  testing  like  a  blunt  instrument  for  dealing  with  the  unknown 
because  when  the  only tool  you  have  is  a hammer,  every  problem  looks  like  a nail.  You  can 

significantly  reduce  the unknown  and  recover  from A/B testing addiction  when  you use  this 

powerful  new  method  in the  ideation  stage. 

Furthermore,  design Darwinism  has a significant  flaw. At best, it can bring an  experience 

to local  quality  maxima.  Only a design  properly  optimized  during the  ideation  and  execution 

stages  for minimum  cognitive  load  can  reach  the global maxima  of possible  quality. 

Johnson  and  Henderson??’?8,  in  their  excellent  book  Conceptual  Models  (CM),  define 

UX  grammar  definition  as  a  technique  to  “design  what  you  are  going  to  design”  ahead  of 

brainstorming,  sketching  and  other  generative  activities.  UX  Magic  extends  CM  to  include 

the  economic  consequences  of grammar  design  in  addition  to  the  cognitive  ones.  It then 

goes  beyond,  integrating  conceptual  model  theory  into  design  patterns,  experience  flow, 

gamification  and  graphic  design.  In  practice,  the  execution  stage  applies  this  theory  to 

formulate  a comprehensive  IxD  specification. 

22 

UX  MAGIC 

References 

1 

Dubberly,  H.  (2005)  How  do you  designe:  A compendium  of models.  http://www.dubberly. 
com/articles/how-do-you-design.html 

2  Whorf,  B.L.  (1956) Science  and Linguistics.  (In Carroll,  J.B. Language,  Thought,  and Reality: 

Selected  Writings  of Benjamin  Lee Whorf).  MIT  Press.  pp.  212-214 

3  Gleitman,  L.  &  Papafragou,  A.  (2005)  Language  and  thought.  (In  K.  Holyoak  and  B. 

Morrison  (eds.),  Cambridge  Handbook  of Thinking  and  Reasoning. 

4,  Casasanto,  D.  (2017)  Relationships  between  language  and  cognition.  (In  B.  Dancygier  ed., 

Cambridge  Handbook  of Cognitive  Linguistics) 

5  Johnson,  J. (2010)  Design  with  the Mind  in Mind.  Introduction. 

6  Shneiderman  B. et al. (2018) Designing  the  User Interface.  Chapter  3. 

7  Norman,  D.  & Draper  S. (1986)  editors;  User  Centered  System  Design:  New  Perspectives  on 

Human  Computer Interaction. 

8  Norman,  D. (1988)  The  design  of everyday  things. 

9  Cushman,  W.  & Rosenberg,  D. (1991)  Human  Factors  in Product  Design. 

10  Wikipedia 

(2019) 

Cognitive 

Ergonomics: 

https://en.wikipedia.org/wiki/Cognitive 

ergonomics 

11  Spence,  R.  &  Apperley  M.  (1982):  Data  Base  Navigation:  An  Office  Environment  for  the 

Professional.  Behaviour  and  Information  Technology,  1 (1) pp.  43-54 

12  Reisner,  P.  (1979)  Using  a  formal  grammatical  Description  of user  actions  to  aid  design. 

Proceedings  of the  Human  Factors  Society—23rd  Annual  Meeting. 

13  Reisner,  P.  (1981)  Formal  Grammar  and  Human  Factors  Design  of an  Interactive  Graphics 

System.  IEEE  Transactions  on  Software  Engineering,  Vol.  SE-7.  No.2 

14  Payne,  S.  J.  &  Green,  T.R.G.  (1986)  Task-Action  Grammars:  A  Model  of  the  Mental 
Representation  of Task Languages.  Human-Computer  Interaction,  Volume 2 (pp. 93-133) 

15  Winograd,  T. & Flores,  F. (1986)  Understanding  Computers  and Cognition. 
16  De  Haan,  G., & Muradin,  N. (1992) A case  study on  applying  Extended  Task-Action  Grammar 
(ETAG)  to  the  design  of a  human  computer  interface.  Zeitschrift  fiir  Psychologie,  200(2), 
135-156 

17  Hartson,  H.  R.,  & Gray,  P. D.  (1992)  Temporal  aspects  of tasks  in the  user  action  notation. 

Human-Computer  Interaction,  7(1), 1-45. 

THEORY 

23 

18 

19 

20 

Brown,  J. (1996)  Evaluation  of the  task-action  grammar  method  for assessing  learnability 
in  user  interface  software.  In  Computer-Human  Interaction,  1996.  Proceedings.,  Sixth 
Australian  Conference  on  (pp. 308-309).  IEEE 

Payne,  S.  J. (2003)  Users’  Mental  Models:  The  Very  Ideas  (In  HCI:  Models,  Theories  and 
Frameworks:  Towards  a Multi-disciplinary  Science  ed. Carroll,  J.M.) 

Suchman,  L.A.  (2007)  Human-Machine  Reconfigurations:  Plans  and  Situated  Action. 
Cambridge  Univ.  Press. 

21 

Wikipedia 

(2019) 

Xerox 

Parc 

history: 

https://en.wikipedia.org/wiki/PARC 

(company)#The_  GUI 

22 

Wikipedia  (2019)  Graphical  User  Interface:  https://en.wikipedia.org/wiki/Graphical 

user_interface 

23 

24 

25 

Johnson,  J. et al. (1989)  The Xerox  Star:  A Retrospective.  IEEE  computer  September  issue 

Wikipedia  (2019)  quote  source: 

https://en.wikipedia.org/wiki/Standing  on_the 

shoulders_of  giants 

DUX  (2017) Iteration  is Not Design—Debunking  Design Darwinism.  https://www.dreamerux. 

com/articles/gme22a625m4te6n7aph33w7gkwpt2g 

26 

Monterio,  M.  (2012)  Design  is a Job. 

27 

28 

Henderson,  A & Johnson,  J. (2011)  Conceptual  Models:  Core  to Good  Design. 

Johnson,  J. & Henderson,  D. A. (2002)  Conceptual  Models:  Begin  by designing  what  to design. 

Interactions  Magazine,  Jan-Feb  2002  issue. 

CHAPTER  3 

Practice 

The “Can  You  Help Us Get This  Right?”  Phone  Call... 
Fortunately,  not  all  consulting  projects  begin  with  a  crisis.  Many  start  with  an  informed 
client  with  significant  company  tenure.  At  the  very  least,  the  client  will  have  a high  degree 
of second-order  ignorance,  which  is defined  as  “knowing  what  you  don’t  know.”  In  this 

context,  the  client  knows  specific  expertise  is required  for  success  and  their  team  doesn’t 

possess  it. 

The  range  of starting  points  in this  conversation  is broad.  The  call  might  come  from  a 

big corporation  or  an  early-stage  startup.  The  size  and  shape  of the company  is immaterial. 

It  may  be  a  new  product  idea,  often  with  substantial  user  and  market  research  already 

completed.  Occasionally,  it  is  an  enterprise  or  medical  legacy  renovation  project  in  the 

planning  stages.  The  starting  point  is also  immaterial. 

What  matters  is  that  these  industry  veterans  understand  that,  when  starting  a  new 

product  effort  from  scratch: 

The  opportunity  is great  (sometimes  once  in a decade  or  once  in a career). 

To proceed  without  a validated  UX concept  early in the process  is suicidal. 

Design  Darwinism  is not  a valid  process. 

Their  organization  lacks  sufficient  expertise  in IxD  synthesis  methods. 

They  will  lose  their  C-level  or  UX  VP  (vice-president)  job  if the  new  design  is not 
successful. 

That  last  bullet  point  will  probably  surprise  you  the  most.  The  vast  majority  of these 

callers  are  UX executives. 

UX management  is a dangerous  career  path’. The average  tenure  of a corporate  UX leader 
in Silicon  Valley  is three  years  or  less.  The  key to  UX management  longevity  is to  establish 
a  scalable  IxD  framework  for  defining  and  designing  products.  The  framework  must  be 
supported  by field  user  research  methods  upstream  in the  discovery  stage  and  downstream 

PRACTICE 

25 

in  the  usability  lab  during  the  validation  stage.  This  is  the  minimum  required  to  deliver 
high-quality  experience  designs  and  not  become  the bottleneck  in the engineering  process. 
It is also  the minimum  to avoid  UX team  burnout. 

But  wait—you  probably  are  thinking,  “We  already  have  a framework  for  UX  design  in 

our  team!” 

The  betting  odds  in Las  Vegas  are  10,000  to  1 that  you  really don’t!  If you  are  lucky,  you 
have a UI  style  guide  created  by a competent  graphic  designer.  It will  lack  an  integrated  UX 
grammar  with  syntax  and  semantics  that  extend  through  the design patterns  and  into  user 
flows.  Why do I have  the audacity  to make  this  claim?  Because  the major platform  software 
vendors,  Apple,  Google,  Oracle  and  SAP,  have  huge resources  and a vested  financial  interest 
in driving  experience  consistency  on  their  platforms.  All four  companies  have  published  UI 

guidelines  woefully  lacking  a scalable  conceptual  model. 

The  final  chapter  of this  book,  titled  Myth,  discusses  how  commercial  UI  style  guides 

currently  fail to support  scalable  IxD  due to the  absence  of an  underlying  conceptual  model. 

Once  you  depart  that  closing  chapter,  I sincerely believe  you will  agree  with  me  that  neither 

the  claim  above  regarding  industry  style guide  completeness  nor  the audacious  title  of this 

book  is an  overreach. 

OK, so  What  Is an  “IxD  Framework?” 

The  word  “framework”  has  been  used  and  abused  by many  professions.  It  is  laden  with 

baggage  that we  must  shed before  proceeding.  Unfortunately,  I am  not  aware  of a better  term 

in the English  language.  So...  please  accept  my apology in advance  for retaining  it. The best  I 

can  offer  is a clear  definition  for the term’s  usage  in this book. 

In  practice,  an  IxD  framework  is  a  systematic  structure  defining  the  layers  of  a 
comprehensive  UI  specification.  The  UX  Magic  framework  draws  upon  both  descriptive 
and  exploratory  HCI  theories  from  several  pioneers  in the  field.  To  name  just a few, Design 
by Levels  (Foley)?,  Stages  of Action  (Norman)?,  Activity  Theory  (Nardi)*  and  the  importance 
of Consistency  (Shneiderman)°.  All  of these  theories  incorporate  a  focus  on  object-action 
relationships  and their  sequencing. 

FIGURE  6  illustrates  the  IxD  framework  layers.  A  suboptimal  decision  on  any  lower 
layer  will  cascade  through  all  the  layers  above.  This  is  why  designing  the  conceptual 
model  grammar  with  the  lowest  cognitive  complexity  at  the  very  start,  and  then  actively 
reinforcing  it within  the upper  layers,  is so  powerful.  I assure  you  that  competent  execution 
across  all  four  layers  will  indeed  appear  to  outsiders  as  a  process  indistinguishable  from 
magic. 

26 

UX  MAGIC 

Our four IxD  framework  layers  are: 
1.  Grammar—tThe  semantic  relationship  between  functionality  and user  goals. 
2.  Visualization—The  semantic  grid layout  containing  recognized  design patterns. 
3.  Flow—The  navigation  over  time,  combination  of content  and task steps. 
4.  Game—tThe  influencing  and rewarding  of user  behavior. 

Design  Examples 

Gamification,  Captology 

User  Flow,  Tasks 

Visualization 

Design  Patterns  & Grids 

Grammar 

O-A  Conceptual  Model 

Figure  6: The  4-Layer  IxD  Framework 

Layer  density  is not  equal.  Grammar  design  (the next  chapter)  is very  fine-grained.  The 

visualization  layer contains  a deep hierarchy  of its  own,  starting  with  raw  UI  components 

which  are  assembled  into  screens  and  eventually  into  a complete  design  language.  The flow 

layer choreographs  how the content  in the lower  layers changes  over  time  due to the actions 

chosen  by the user. 

IxD  visualization  characterizes  how  design  patterns  present  the  grammar.  It  is  not 

the  same  as  graphic  design,  but  the  two  topics  are,  of course,  interrelated.  No  amount  of 
graphic  design  tweaking  can  compensate  for  the  absence  of a  coherent  conceptual  model 
or  ineffective  task  flow.  This  is another  expensive  lesson  non-UX-literate  executives  learn 
too  late  after  funding  what  I affectionately  call  the  “lipstick  on  a pig”  (LoP)  project.  An  LoP 
attempts  to resuscitate  an  old UX or  rebrand  acquired  software  products  to pretend  they are 
part of a larger integrated  suite.  An LoP  fire drill  exercise  can  never  improve  the usability  of 
the targeted  product  or service. 

High-quality  graphic  design  is  extremely  important  for  extracting  maximum  value 
from our  IxD framework  output.  That’s  why it merits  an entire  chapter to itself immediately 

PRACTICE 

27 

following  our  chapter-by-chapter  journey  through  the triangle  diagram  above. 

You  might  be  wondering,  shouldn’t  there  be  a  “lipstick  on  a  pig”  phone-call  story 
inserted  here  to wrap  up this  section?  I am  both  sorry  and  glad to say  that  I can’t  offer  you 
one.  In my corporate  career  I never  agreed  to perform  one,  and  in my  consulting  career  no 
one  has  asked.  Of course,  I would  turn  it down,  anyway,  regardless  of price.  There  are  much 
better  places to apply one’s  talents  than  an  LoP  assignment. 

Value  Proposition 

Best  practice  product  development  begins  with  a discovery  stage  consisting  of market  and 
user  research.  The  research  results  are  captured  in  personas,  journey  maps  and  other 
artifacts,  which  are  too  numerous  to elaborate  here. 

Following  this  discovery  stage,  the  body  of  information  collected  is typically  dumped 

into  the laps of designers  (aka “the  creatives”)  without  a formal  synthesis  stage that  includes 

conceptual  model  definition.  The creatives  are  expected  to intuitively  generate  UX proposals 

in this  ideation  stage  which  simultaneously  meet  user  and  business  goals.  And...  oh, by the 

way,  they had  better  be easy to code,  or  development  will  reject  them  as  too  expensive.  This 

is exactly where  the Achilles  heel  of most  conventional  UX practice  lies  today.  It is the weak 

spot  often  lacking both  method  and  discipline  that  leads  to a design’s  eventual  downfall. 

This  seminal  creative  ideation  event,  splattered  across  whiteboards  in as  many  colors  as 

possible,  is often viewed  as magic. Why? It is because  UX sketches  emerge  out of thin air. Each 

sketch  represents  a possible  solution  despite  the  ambiguity  and  contradictions  inherent  in 

the  requirements  emanating  from  the  discovery  stage.  Inspiration  for these  initial  sketches 

is drawn  from  the  creatives’  previous  experience  with  similar  or  competitive  products.  It 
is also  drawn  by referencing  patterns  in popular  internet  consumer  services  regardless  of 
whether  they are  applicable  to the business  domain  at hand. 

Following  the  conversion  of  initial  sketches  into  low-fidelity  UX  wireframes,  a 
seemingly  endless  round  of discussions  with  stakeholders  such  as  product  management 
and engineering  takes  place. This  discussion  further  informs  constraints  and dependencies. 
It  always  identifies  additional  requirements  for  which  alternative  sketches  must  be 
produced.  This process  continues  to iterate  until  the product team  runs  out of time  or money 
(aka  budget).  Then  the  expensive  process  of morphing  the  last  round  of sketches  into  an 
official  specification  begins.  This  specification  could  be a clickable  prototype.  Lengthy  UX 
documents  are  no  longer fashionable.  No one  reads  them,  anyway. 

Regardless  of  the  specification  format,  this  risky  path  enshrines  all  conceptual 
weaknesses  embodied  in the initial  sketches  within  the product  code.  And...  it becomes  very 

28 

UX  MAGIC 

expensive  to  revisit  designs  when  these  weaknesses  are  discovered  as  the  development 
process  accelerates  toward  release  and pilot customers  provide  early feedback. 

The  limitations  of the intuition-focused  ideation  stage  are  many.  They include: 

Weakness 

No formal  synthesis  stage 

Result 

Scope  is unclear  (So, no  one  can  know  when  a 
design  is complete.) 

No  upfront  technique  to  minimize  complexity 

Inability  to  reach  peak usability  level 

Lack  of a prioritization  approach 

Expensive  rework  and  endless  debate 

Premature  focus  on  design  patterns 

Suboptimal  UX  architecture  and  inconsistency 

Believing  you  can  A/B test  your  way to quality 

Settling for an  inferior  result 

The  cumulative  effect  of these  weaknesses  can  be  compared  to  the  mature  process  of 

building  construction  dating  back  to  the  Roman  Empire  or  earlier.  In  an  architectural 

project,  this  intuitive  process  would  be  like  starting  with  the  selection  of  roof  material 

without  knowing  the  actual  site  location  for the  building.  It doesn’t  matter  that  you  know 

the  building  will  be  a school.  It does  not  matter  that  you  have  visited  many  schools  whose 

designs  you  appreciated.  Combining  all your  favorite  elements  from  other  school  buildings 

you’ve  known  into  this  new  building’s  design  would  only  result  in the  Frankenstein  effect 

for the finished  structure. 

The  previous  chapter  introduced  the  fallacy  of design  Darwinism,  which  assumes  that 

continuous  rounds  of A/B testing  and  incremental  changes  will  eventually  lead  to  a quality 
result  regardless  of any  inherent  initial  flaws.  This  is simply  not  true.  If the  foundation  is 
flawed,  no  amount  of post-hoc  patching will get to the highest  level  of usability,  commercial 
success  and  user  delight  that  could  be achieved  with  a better-crafted  foundation. 

So,  let’s  remove  the  Achilles  heel  with  a  better  approach.  Instead  of  immediately 
beginning  to  sketch  screens  in this  prematurely  launched  ideation  stage,  postpone  it for  a 
little  while.  Insert  an  IxD  synthesis  stage.  By creating  a conceptual  model  before  sketching, 
you  will  leverage  the  powerful  relationship  between  language,  thought  and  grammar 
complexity  to  set  your  initial  direction.  It will  make  your  design  process  faster  and  less 
expensive,  and  result  in  high-quality  experiences.  It  will  also  provide  a  very  effective 
communication  tool  for  your  design  team  to  use  when  engaging  with  the  surrounding 
stakeholder  ecosystem. 

PRACTICE 

29 

Google  Sprints, Agile and  Conceptual  Models 
Let  me  put  all  the  cards  on  the  table,  face  up.  All  software  development  processes  are 
optimized  for the  benefit  of coders,  not  UX  designers.  That  certainly  won’t  change  in my 
lifetime  and  probably  not  in yours.  So, get over  it! What  follows  is my dissection  regarding 
how  conceptual  modeling  fits into today’s  development  landscape.  This detour  is primarily 
for the benefit  of UX leaders. 

Agile®  is the  most  popular  software  development  process  today.  Its origins  and  principles 
are  described  in the  Agile  manifesto’.  The  Agile  goal  is to  make  the  software  engineering 
factory run  efficiently  by building and testing code  in small,  useful  increments.  It is a process 
predicated  on  continuous  learning throughout the development  lifecycle.  Most engineering 
managers  would  agree  that,  while  not  perfect,  Agile  is  better  than  the  prior  Waterfall 
process.  Waterfall  had  a  hard  separation  in time  between  definition  and  construction.  It 
was  not  iterative  in  nature.  Moreover,  it contained  no  built-in  mechanism  to  improve  as 
team  knowledge  grew  and  requirements  changed  during coding. 

Integrating  traditional  UCD  methods  inside,  on  top  of or  before  Agile  has  been  a  source 
of stress  for  UX  practitioners  for  decades.  Much  has  been  published  on  how  to  execute 
UX  design  within  the  constraints  imposed  by Agile®®!°.  This  ranges  from  the  sprint-zero 
approach,  where  UX  sprints  run  concurrently  but  upstream  of  coding  sprints.  Other 
approaches  introduce  an  extensive  high-level  design  activity  before  coding  begins.  Some 
books—for  example,  Lean  UX'"—describe  how  to  apply  Agile  methods  to  the  UX  process 
itself to yield efficiency  improvements  and  keep  pace  with  the coders. 

However,  as  generally  practiced  today,  Agile  is at  high  risk  of devolving  into  an  efficient 
garbage-in  > garbage-out  process”.  This  is because  insufficient  time  is budgeted  upfront 
for  research,  lateral  thinking,  which  is the  process  of generating  competing  solutions  (to 
find  the  best  one),  and  concept  validation.  Rapidly  building  a  product  whose  core  value 
proposition  is unvalidated  generally  results  in shipping  something  no  one  will  purchase— 
clearly,  then,  not  a recipe  for commercial  success.  Most  new  products  fail  most  of the time. 
This  is a frequent  root  cause. 

The  Google  Sprint  process*?  attempts  to mitigate  the  inherent  risk  in Agile.  Its overarching 
goal  is to ensure  the  team  is “building  the  right thing.”  The  process  of “building  it the right 
way” can  come  later,  and  only  if the  core  idea  proves  valid.  A Google  Sprint  operates  with 
a  predefined  process  condensed  into  a  one-week  multidisciplinary  exercise.  It starts  with 
interviews of subject  matter  experts,  leading to aseries  of structured  brainstorming  exercises 
for idea  generation.  Team  voting  is used  to choose  a concept  direction  with  a  minimum  of 
debate.  Next,  the selected  ideas  are  articulated  in the form  of an  exploratory  UX prototype. 
The  process  ends with  half a day of formative  prototype  user  testing to determine  if it fulfills 
the  user  and  business  goals.  The  Google  Sprint  method’s  main  advantages  are  speed  and 
low cost.  Often  this style of ideation  cycle expands  into  additional  rounds of sprints,  but the 
potential  for success  can  be evaluated  reasonably  well  in a single week’s  effort. 
It is important  to  note  that  the  Sprint  prototype,  used  for  idea  validation,  is not  intended 

30 

UX  MAGIC 

as  a final  UI  specification.  It is  a minimal  artifact  used  as  a  research  stimulus.  The  design 
patterns  it contains  need  not carry  over  to the actual  implementation. 
Most  importantly  for  us,  the  granularity  of  requirements  needed  to  conduct  a  design 
sprint  is at  the  coarser  “scenario”  level.  For  those  familiar  with  the  Scrum  management 
technique  for Agile,  you  can  substitute  the  term  “epic”  for  “scenario.”  This  gross  level  of 
detail  facilitates  collaboration  across  stakeholder  disciplines,  each  with  its own  objectives 
and  vocabulary.  Scenario  granularity  is NOT  sufficient  for the definition  of the conceptual 
model  grammar.  While  it is helpful,  expansion  to the finer-grained  level  of user  stories  or  a 
traditional  human  factors  task  analysis  is required. 

The  aspect  of Agile  most  relevant  to conceptual  model  definition  is the representation  of 
requirements  as  user  stories.  The  extraction  of grammar  from  functional  user  stories  is 
central  to the  UX  Magic  method.  This  is the foundation  of the  UX synthesis  stage  that  must 
be inserted  before  ideation  begins.  Note  that  UX teams  will  likely  need  to create  additional 
user  stories  to capture  the behavioral  requirements  beyond  those  stories  needed  purely for 
engineering  package-tracking  purposes. 

A product  is the logical sum  of its user  stories. 

Unfortunately,  this  creates  a  significant  challenge  during  the  synthesis  stage  for  a  totally 
new  product.  The Agile religion  believes  that only the scope  definition  for  a minimum  viable 
product  (MVP)  is required  to begin coding.  However,  in order to create  a scalable  conceptual 
model,  the  product  management  team  must  collect  requirements  beyond  the  MVP  and 
envision  a  mature  version  as  best  they  can.  While  the  mature  version’s  requirements  are 
not  a  precondition  for Agile  development  to  begin,  they will  benefit  the  technical  tasks  of 
code  architecture  and  system  interface  definition. 

Failure  to design  the current  version  without  a projection  of future  requirements  will  result 
in  the  haphazard  organic  growth  in  the  user  experience  in  subsequent  releases.  Even 
when  the  initial  IxD  grammar  is dense,  organic  growth  due  to  feature  creep  generates 
inconsistencies.  Organic  growth  over  time  can  transform  an  initially  good  experience  into 
a  mediocre  one,  leading to growing  user  frustration  with  each  release.  Need  an  example  to 
visualize  this?  Reflect  back  over  the  last 20 years  of MS  Office  upgrades.  | rest  my case! 

The  Broader  View 

Interaction  design  as  defined  by Jonas  Lowgren  (2019)  is  “about  shaping  digital  things  for 
people’s use”™. The success  of these things—or  “artifacts”  as he calls them—can be measured 
by how well  they support  the users’  goals. 

The  process  of  designing  these  things  successfully  involves  deeply  exploring  the 
application  domain  and  understanding  the  users’  goals  in  fine  detail.  It  also  includes 
defining  the  information  that  must  flow  through  the  product  or  service  in  order  to  offer 

PRACTICE 

31 

a  satisfactory  solution.  In  the  early  ideation  stage,  when  solutions  are  proposed,  their 
primary  purpose  is to support  the  designer  in thinking  through  the  multitude  of functions 
and  constraints.  These  initial  artifacts  are  used  for  team  communication  and  to  solicit 
constructive  criticism.  This  early period  is characterized  by lateral  thinking,  the process  of 
generating  as  many  unique  alternative  solutions  as  possible.  IxD  can  be  used  as  a  tool  to 
think.  Later,  with  additional  user  research  and validated  requirements,  IxD must  be used  as 
the foremost  tool  to build. 

Conceptual  modeling  can  play an  important  role  in the tool  to think  ideation  stage.  It is 

critical  and should  never  be optional  in the tool  to build  execution  stage. 

In my  own  practice,  I always  introduce  conceptual  modeling  during  the synthesis  stage. 
This  is because  of its  inherent  strength  as  a traceable  synthesis  technique  for translating 
requirements  into  the  foundation  for  a  user  experience.  Several  alternative  conceptual 

model  definitions  can  be  created,  evaluated  for  complexity  and  refined  concurrently. 

Additional  requirements  discovery,  if necessary,  can  take  place  at  the  same  time.  Like  all 

creative  challenges,  there  will  be a plurality  of valid  solutions,  each  with  its  own  strengths 

and  weaknesses.  There  is  no  single  right  conceptual  model  for  a  product  any  more  than 

there  is only one  valid  painting  of a landscape  scene. 

At  the  execution  stage,  the  conceptual  model  will  establish  the  cognitive  foundation 

upon  which  the higher framework  layers sit. With  this  foundation  in place,  IxD  specification 

shifts  to design  pattern  selection  and navigation  flow. 

Johnson  and  Henderson®  note  that  the  conceptual  model  represents  the  designer’s 

idealized  communication  of  the  information  and  functionality  in  the  human-computer 

discourse.  I fully embrace  their viewpoint. 

The  magic  starts  with  this  idealized  optimization  for minimizing  cognitive  load  at the 
beginning  of the synthesis  stage  and then  carries  it forward  into  the  ideation  stage  of product 
creation.  This  is where  I always  start  the creative  process,  and  so  should  you. 

The  Difference  Between  Theory  and  Practice 
The famous  baseball  manager  and philosopher  Yogi Berra”  was  quoted  as  saying,  “In theory 
there  is no  difference  between  theory and practice.  In practice  there  is.” 

The  remainder  of  this  book  will  guide  you  layer  by  layer  through  the  UX  Magic 
framework.  Many  example  screens  are  given to reinforce  the  theory  and  provide  examples 
you  may  reference  for  future  practice.  Install  the  power  crystal  in  your  lightsaber  and 
prepare  to level  up. 

32 

UX  MAGIC 

References 

1 

Rosenberg,  D.  (2019)  The  Business  of UX Management,  Interactions  Magazine,  May-June 
2019  issue. 

2 

Foley,  J. et al. (1995)  Computer  Graphics:  Principles  and Practice  2"¢ Ed. 

3  Norman,  D. (2013)  The Design  of Everyday  Things. 

1,  Nardi,  B.  (1996)  Studying  context:  A comparison  of activity  theory,  situated  action  models 
and  distributed  cognition.  Context  and  Consciousness:  Activity  Theory  and  Human-Computer 
Interaction.  MIT  Press. 

5  Shneiderman  B.  et  al.  (2018)  Designing  the  User  Interface:  Strategies  for Effective  Human- 

Computer  Interaction  6 Edition. 

6  Wikipedia  (2019)  Agile  software  development:  https://en.wikipedia.org/wiki/Agile 

software  development 

4 

loeb 

8  McInerney,  P. (2017)  UX in Agile projects:  Taking stock  after 12 years.  Interactions  Magazine, 

March-April  issue. 

9  Armitage,  J. (2004)  Are  agile  methods  good  for design?  Interactions  Magazine,  Jan-Feb 

issue. 

10  Detweiler,  M.  (2007)  Managing  UCD  within  agile  projects.  Interactions  Magazine,  May- 

June  issue. 

11  Gothelf,  J. & Seiden,  J. (2016)  Lean  UX:  Designing  Great  Products  with Agile Teams. 

12  Rosenberg,  D.  (2010)  Garbage  in, Garbage  out,  the Agile  Way.  User  Experience  Magazine, 

April issue 

13  Knapp,  J. et  al.  (2016).  SPRINT:  how  to  Solve  Big Problems  and  Test  New  Ideas  in Just  Five 

Days. 

14,  Lowgren,  J. (2019)  Interaction  Design—brief  intro.  The  Encyclopedia  of Human-Computer 
Interaction,  2nd  Ed.  Interaction  Design  Foundation.  https://www.interaction-design. 
org/literature/book/the-encyclopedia-of-human-computer-interaction-2nd-ed 
interaction-design-brief-intro 

15  Johnson,  J. & Henderson,  A. (2012)  Conceptual  Models,  Core  to Good  Design. 
16  BrainyQuote  (2019) https://www.brainyquote.com/quotes/yogi  berra  141506 

CHAPTER  4 

Grammar 

Visualization 

Grammar 

| Can’t  Electronically  Sign My $%#@4  Tax  Return! 

Blame  the  user:  me,  a UX  expert  with  more  than  40 years  of experience,  who  has  designed 

more  than  100  commercial  products  and  evaluated  the  inadequate  designs  of nearly  1,000 

more.  I was  angry  that  the link my accountant  had  sent  to  e-sign  this  year’s  tax  returns  led 

to asystem  where  I could  not  complete  the task.  Like  all of you,  I have  found  my way through 

many  instances  of poorly designed  software.  But this  time,  I was  truly stumped.  Of course,  it 

turned  out  that  the  system  was  working  “as  designed.”  This  was  not  some  back-end  server 

bug that  I was  pulling  my hair  out  over. 

I contacted  my  accountant  immediately.  I was  flummoxed  by an  error  message  on  the 

last  screen.  After  stepping  through  a  six-page  wizard  that  asked  me  to  answer a list  of 
personal  questions  to  validate  my  identity,  the  system  would  not  accept  my  signature.  My 
accountant  confirmed  that many other  clients  had called  to inform  him that this new  e-sign 
system  was  broken.  I gave  up.  I printed  the forms,  signed  them  and  drove  over  to his  office. 
So much  for technology  making  our  lives  better. 

34 

UX  MAGIC 

What  was  the  usability  issue  that  made  me  feel  like  such  an  idiot?  It was  an  action 

grammar  mistake  so  obvious  that  I couldn’t  figure  it out. 

Then,  having  answered  all  the  security  questions,  previewed  my  tax  returns  and  both 
the  Federal  and  California  e-sign  authorization  forms,  I arrived  on  a screen  that  asked  me 
to  confirm,  sign  and  “ENTER a PIN.”  But  I don’t  have  a  PIN!  I don’t  have  an  account  with 
this  e-sign  company.  My password  for the  accountant’s  portal  failed.  I had  never  used  this 
system  before.  Underneath  this  field  was  a cryptic  hint  “(anything  but  000000)”.  I guess 
that was  a valuable  clue, but  I was  not  playing  the exploration  game  Myst.  I was  in a hurry to 
get my tax  return  filed  and  drive  to the  university  to  teach a class.  I reread  the  accountant’s 
email  several  times,  looking  for a PIN  they might  have  assigned  on  my behalf.  I looked  for 
additional  emails  where  the PIN might have been  sent  separately.  I looked  on  my phone fora 

text  message  with  the  PIN.  It was  nowhere  to be found. 

If a  conceptual  model  had  been  built  before  this  hack  was  released,  the  action  would 

have  been  “CREATE.”  And...  this  verb  would  have  been  used  as  the  field  label,  along  with 

instructions  for  what  a  valid  PIN  could  look  like,  not  what  it can’t  look  like.  ENTER  and 

CREATE  are  not  action  synonyms.  Here  was  a bad  design  which  induced  a painful  spike  in 

my  cognitive  load  because  of one  miserable  little  label.  Out  of the  kindness  of my  heart,  I 

will blame  the  developers  and  assume  no  UX person  was  employed  by this  software  vendor. 

If this  product  was  usability  tested  and  passed,  somebody  needs  to  go to jail for practicing 

UX without  a license. 

Start  with  the  Conceptual  Model,  Not the Screens 

The theory and practice  chapters  introduced  the cognitive  science  foundation  for conceptual 
model-based  IxD.  Now,  it’s  time  to apply that  knowledge.  Our  formal  synthesis  stage begins 
with  a three-step  recipe for conceptual  model  definition. 

The  grammar  layer starter  recipe  is: 

1. 

Define  the Objects  and Actions  (then  iterate  until  as  dense  as  possible). 

2.  Enumerate  the Attributes  for every  Object. 

3.  Prioritize  the  object/action  pairs. 

GRAMMAR 

35 

Define  the 
Objects  and 
Actions 

Enumerate  the 
Attributes  for every 
Object 

Prioritize  the 
object / action 
pairs 

Figure  7: The  grammar  layer  starter  recipe 

To  illustrate  these  three  steps,  let’s  imagine  an  animal  adoption  service.  The  goal  of 
this  service  is to help potential  pet owners  find  a suitable  dog. Fundamentally,  it is a multi- 

species  dating  site.  Based  on  a  human  profile  containing  owner  goals  (e.g.,  protection, 

companionship,  exercise),  the  system  suggests  the  best  available  canine  match  in  the 

kennel  at that  time.  Additional  services  include  providing  educational  information,  such  as 

caring for your new  canine  family member.  The  service  is named  MatchDog.  As  a nonprofit, 

it  requires  donations  to  survive.  This  financial  aspect  (aka  the  business  model)  is  an 

important  part of the prioritization  step as  well  as  the  IxD grammar  definition  itself. 

ee MatchDog 

Your  conceptual  model  definition  DOES  NOT  imply any particular  screen  design  or  flow. 

As  will  be  shown  in  the  following  visualization  chapter,  there  will  be  many  valid  screen 
designs  that  can  communicate  the  conceptual  model  (CM).  NEVER  start  sketching  screens 
and  then  try to  reverse-engineer  a CM  from  them.  This  is a rookie  mistake  that  can  get you 
ejected  from  the Jedi academy. 

Today,  most  experiences  are  multichannel.  It  is  critical  that  the  same  conceptual 
model  grammar  be  used  across  every  channel  within  the  same  system.  However,  task 
prioritization  is often different  between  the web (desktop),  mobile  and wearable  experiences. 
The  most  frequent  tasks  are  not  the  same  when  the  screen  size  goes  from  big to  tiny.  This 
is also  true  if you  incorporate  a chatbot  or  smart  speaker  experience  in your  solution.  The 
conceptual  model  must  remain  the same  even  when  there  is no  visible  UL. 
So...  with  that brief recipe  overview  concluded,  let’s  start  cooking. 

36 

UX  MAGIC 

Recipe  Step  1—Transform  Requirements  Into  Objects  and 
Actions 
The  IxD  conceptual  grammar  definition  converts  the  product  requirements  into  a tangible 
artifact  utilized  in all four  layers  of the Magic  framework.  This  begins  our  formal  synthesis 
stage. 

Product  requirements  can  come  from  multiple  sources  and  are  captured  in  many 
formats.  In  mainstream  practice  today,  they  are  identified  through  user  and  market 
research  and can  be documented  in the following  artifacts: 

Human  factors  task analysis 

Contextual  inquiry  studies 

Problem  space  research 

Focus  groups 

User  diary studies 

Structured  interview  reports 

Journey  maps 

User  personas 

Competitive  analysis 

Current  user  feedback 

Business  rules  and  processes 

Regulations 

Irrespective  of source  or  format,  every  product  requirement  can  be  deconstructed  into 

one  or more  user  stories. 

The output  of the Google  Design  Sprint and  Design Thinking  methods  are  intentionally  not included  in this list. 
REreE to  the  sidebar  regarding  how  other  innovation  methods  as  well  as  the  Agile  development  process 
integrate  with  the  IxD  conceptual  modeling  activity. 

User  Stories  Are the Single  Source  of Truth 

User  stories  are  the  fundamental  building  block  for  product  definition  today.  However 
user  stories  are  not  a  new  invention.  In  older  development  methodologies,  such  as  the 
software  Waterfall  approach,  they  were  called  “use  cases.”  In  textbooks  on  engineering 

. 

. 

. 

; 

GRAMMAR 

Hf 

requirements,  they were  called  “scenarios.”  Historically,  there  are  differences  in the  task- 
detail  granularity  between  these  methods.  Fortunately,  those  differences  are  immaterial 
to  conceptual  grammar  definition.  They  can  all  be  used  as  inputs,  but  additional  work  is 
necessary  to reformulate  them  into  user  stories  that  meet  our  desired  degree  of precision. 

User  stories  are,  anthropologically  speaking,  a cultural  boundary  artifact.  They constitute 
a communally  recognized  knowledge  representation  used  for different  purposes  by multiple 
constituencies.  Within  the  product  development  process,  each  stakeholder  discipline 
incorporates  them  into  their  workflow  to  generate  deliverables  for  their  downstream 
stakeholders.  For product  management,  user  stories  define  increments  of functional  scope. 
For  Agile  engineering,  user  stories  constitute  a  coding  unit  of work  that  can  be  assigned, 
estimated  and  tracked  to  measure  both  completion  velocity  and  software  quality.  For  UX 

designers,  user  stories  are  the  source  from  which  task  functionality  and  domain  content  is 

extracted  and converted  into  an  experience  design. 

Each  user  story  represents  a meaningful  unit  of value  to  the  user.  A story’s  granularity 

is smaller  than  a feature.  It would  never  represent  an  entire  application  module.  An  example 

of  a module  would  be an  embedded  private  messaging  system  within  a medical  product.  In 

Agile parlance,  this  module  level  is referred  to as  an  “epic.”  An epic could  contain  a hundred 

or more  related  user  stories.  An appropriate  example  for user  story granularity  would  be the 

ability to attach  a photo  to the private  message. 

Below  are  five  sample  user  stories  for  our  hypothetical  MatchDog  adoption  nonprofit. 

Assume  the service  uses AI to match  dogs to potential  owners  based  on lifestyle compatibility 
metrics.  A dog that  needs  daily exercise  would  desire  an  athletic  owner  to run  with  them  in 
the park every  day. 

Each  sample  story  expresses  a different  combination  of user  goal and  domain  content. 

They can  easily be analyzed  to identify  the nouns,  verbs  and  adjectives  in each  sentence. 

“As a parent,  I want  to find  a friendly dog that will help teach  my children  to be responsible.” 

“As an  elderly widow  living alone,  I want  to adopt  a dog for my protection.” 

“As a daily runner,  I need  an  active  dog that  can  fit into  my exercise  routine.” 
“As a satisfied  owner,  I want to share  photos of my new dog with the MatchDog community.” 
“As  a pet lover,  I would  like  to  donate  money  so  the  MatchDog  organization  can  grow  its 
services” 
ET 
Ont nn 
Legend:  Noun  >  Object;  Verb  > Action;  Adjective  > Attribute 

38 

UX  MAGIC 

The  objects  that  stand  out  immediately  are  People  (users),  Dogs,  Money  and  the 
MatchDog  organization  itself.  The  actions  contained  in these  stories  are  Find,  Adopt  and 
Donate.  Dogs  as  an  object  have  dozens  of physical  attributes  including  age,  size,  gender, 
personality  and  breed.  Three  dog  personality  characteristics  contained  within  these 
stories  are  particularly  insightful.  These  are  the  adjectives  (attributes)  Friendly,  Active 
and  Protection.  These  attributes  would  drive  the  AI  matching  algorithm  to  suggest  an 
appropriate  animal  based  on  human  and  dog personality  profile  match.  The best  match  for 
the family (parent  story) might be a young  Collie,  while  the best match  for the elderly widow 
focused  on  security  might be  a mature  German  Shepard.  If security  was  not  an  issue,  then 
maybe a little  lap dog would  be better  suited  for the  elderly  person  and  more  appropriate  if 

they live  in a small  apartment. 

Animal  photos  are  another  important  attribute.  If the  primary  purpose  of the  service 

were  photo  sharing,  then  it would  be more  appropriate  to treat  photos  as  an  object,  but  that 

is not  the case  for this  system. 

During  the  pet adoption  process,  which  spans  at least  two  weeks,  the  user  will  likely be 

switching  between  the web  and  mobile  channels  several  times a day. At first,  their  focus  is 

to find  a dog. Later  on,  it is to keep current  with  the adoption  process  and take  delivery. 

Epics  Bundle  User  Stories 

To  define  the  complete  scope  of MatchDog  would  require  hundreds  of user  stories.  These 
stories  would be grouped  into epics for management  and designer convenience.  Sample epics 
could  include: 

1.  Discovery  of the MatchDog  service  and determining  if it is trustworthy. 

2.  Mapping  the user’s  goals with  the appropriate  breeds  and  available  dogs. 

3 

Arranging  to meet  the dog in person. 

4.  Education  on  howto  be a first-time  owner. 

5.  Preparing  the adoption  application  forms. 

6.  Paying for medical  preparation  of the dog (spay/neutering  or shots). 

7.  Acquiring  the equipment  and food needed  to maintain  the dog. 

8.  Sharing your  experience  with  others. 

9.  Volunteering  time  or  donating  money  to the organization. 

10.  Surrendering  a dog if you  can  no  longer take  care  of it. 

GRAMMAR 

oe) 

The  epics  above  are  organized  in a linear  time  sequence.  Each  epic would  have  its  own 
detailed  journey  map.  There  could  be  other  equally  valid  ways  to  bundle  the  hundreds  of 
stories  that  define  the  service.  The  research  to  support  and  document  the  epics  occurs 
during the  discovery  stage.  Our  goal is to use  that  information  as  the  input to  our  formal  IxD 
synthesis  stage. 

In practice,  only a subset  of the user  stories  will  be implemented.  In the  initial  Minimum 
Viable  Product  (MVP)  for  this  service,  the  development  budget  and  business  priorities  will 

determine  which  stories  are  included.  Later  versions  will  implement  additional  user  stories. 

The  conceptual  model  should  not  be  limited  to  the  MVP  scope;  it should  consider  likely 

future  stories.  However,  the  entire  pool  of  potential  stories  may  never  be  implemented. 

Many  will  be fringe  cases  that  have  no  business  value.  Courage  is required  by both  product 

management  and  user  experience  teams  to  reject  the  edge  cases.  Doing  so  will  facilitate  a 

more  compact  grammar  with  proportional  improvements  in usability. 

Create  a First-Pass  Conceptual  Grammar 

Reduction  to the densest  grammar  matrix  capable  of supporting  the hundreds  of user  stories 

is an  iterative  process.  A first  attempt  to synthesize  a grammar  for MatchDog might look like 

TABLE  4 below.  The  initial  attempt  is always  messy.  It does  not  matter  how  many  products 

you have  designed  using this  method.  Think  of this  as  a Rubik’s  cube puzzle. You will need  to 

twist  it many  times  to make  everything  line  up neatly. 

ee 

Adopt 

Join 

Schedule 

Share 

Surrender 

Table  4: A first-draft  Object-Action  matrix  (too  sparse  and  redundant) 

There  are  many  opportunities  to  reduce  the  number  of objects  and  actions  from  this 

first-pass  definition. 

40 

UX  MAGIC 

Object  simplifications  include: 

The  Calendar  is a UI control  pattern,  not  a conceptual  object. 

Advocacy  has  no  actions;  it should  be an  attribute  of the  organization. 

Events  can  be considered  an  attribute  of the  organization. 

Services  is just a content  type. 

Community  is a subset  of people;  membership  can  be a people  attribute. 

- 

- 

- 

- 

Action  simplifications  include: 

- 

- 

Schedule  can  bea  shared  attribute  of dog, owner  and  the organization. 

Join can  be an  implicit  activity  within  the creation  of a user  profile. 

Exclude  Non-Transactional  Actions 

The  role  an  action  plays in the experience  determines  if it merits  inclusion  in the conceptual 

model  grammar. 

An action’s  role  is either: 

- 

- 

Transactional  (create,  update,  delete,  submit,  buy, sell,  etc.)  or 

Non-transactional  (view,  expand,  contract,  hide,  show,  browse,  etc.). 

Anon-transactional  action  is one  that  does  not  operationally  move  the  task forward  by 

changing  the  state  of an  object.  Examples  of non-transactional  actions  include  the  expand 
and  collapse  buttons  in  a  page  region  or  table  control  and  generic  actions  such  as  View 
and  Browse.  Non-transactional  actions  should  not  be  included  in  the  conceptual  model 
grammar. 

Progressively  Refine  and  Compact 

The  majority  of  content  to  be  presented  within  MatchDog  exists  only  in  the  context  of 
a  specific  dog  or  the  organization  itself.  This  is another  important  grammar  compaction 
clue.  The  puzzle you  are  trying to solve  is to define  the  fewest  number  of concepts  that  can 
articulate  the complete  requirement  set. 

Attributes  can  also be common  across  multiple  objects.  This  is another  clue  to follow  up 
on  as you strive  for maximum  compression.  For example,  no  calendar  or  appointment  object 
is needed.  An appointment  can  be modeled  as  acommon  attribute  spanning  a dog, an  owner 
and the organization. 

GRAMMAR 

41 

Operationalizing  the  changes  listed  above  and  shifting  content  representation  to 

attributes  whenever  possible  yields  the dense  grammar  proposal  shown  in TABLE  5. 

Objects 

Donate 

Adopt 

Schedule 
xX 

Share 

Lee ee  aed 

Table  5:  Compact  Object-Action  matrix 

Let’s  Do the  Math 

Table  4 calculation:  Objects  x Actions  =  66 

Table  5 calculation:  Objects  +  Actions  =  9 

9 divided  by 66  is approximately  14%. 

Let’s  double  this  result  to  28%  to be fair since  TABLE  5 is not  perfectly  symmetrical. 

In  practice,  a  perfectly  dense  grammar  is  unlikely  to  exist;  we  just  strive  for  the 

minimum  number  of blank  cells.  Even  with  the  penalty  applied,  the  grammar  in  TABLE  5 

results  in  a CM  with  approximately  72%  less  cognitive  load  compared  with  TABLE  4.  Note, 

this  cognitive  complexity  reduction  was  for the  identical  functional  scope.  No  functionality 

was  removed—just  thoughtful  semantic  analysis  during  our  early  synthesis  activity  to 

convert  the user  stories  into  a conceptual  model  grammar. 

A subtle  compression  included  in TABLE  5  is that  one  can  donate  a  dog (upper-left  cell). 

Most  shelters  take  in animals  reluctantly  surrendered  due  to  owner  lifestyle  changes.  This 

requirement  is identified  in the  tenth  epic,  even  though  it occurs  infrequently.  Positioning 
it as  a  “donation”  to  the  shelter  instead  of as  a unique  Surrender  action  communicates  this 
unfortunate  task  in  a more  empathetic  fashion  instead  of flagging  it as  an  owner  failure. 
This  might  be going  too  far  in terms  of grammar  compaction.  Determining  if it oversteps 
the  compression  goal and  would  yield a convoluted  user  flow  is left  as  an  exercise  for those 
readers  who  choose  to  participate  in  the  parallel  MatchDog  portfolio-building  exercise 
provided  by the  IDF. 

It will take you a while  to become  facile with thinking  about  interaction  from  this purely 
semantic  perspective,  without  visualizing  screens  in advance.  But...  eventually  it will  click 
and become  your go-to  UX  design  synthesis  technique. 

That concludes  the first official  recipe step, but remember  that iteration  will be required. 
When  you proceed  to step  two,  be prepared  to bounce  back  to step  one  and  make  additional 

42 

UX  MAGIC 

refinements  as  opportunities  for further  simplification  emerge. 

Recipe  Step 2—Attribute  Enumeration 
The  second  step  in  conceptual  model  construction  is  identifying  the  relevant  attributes 
for  every  object  type.  This  enumeration  exercise  is also  an  iterative  activity.  While  still  in 
the  synthesis  stage,  any  refactoring  of the  object-action  grammar  matrix  will  require  the 
updating  of the  attribute  list.  During  the  execution  stage,  the  list  of attributes  can  grow  as 
developers  identify  additional  data  values  and  states  necessary  to  make  the  product  logic 
work.  And...  over  the life of  a successful  product,  each new  release  will add functionality.  The 
more  this  incremental  functionality  can  manifest  as  new  attributes  for existing  objects,  the 
easier  it will be to keep cognitive  load  low in each  subsequent  release. 

Three  Types  of Attributes 

Attributes  can  be grouped  into  three  types: 

1. 

Entity definition  (data fields  to create  or  edit  the object) 

2.  Status  of object  (available,  adopted,  sold) 

3.  State  of object  (draft,  published,  voided) 

Examples  of  attributes  for  the  MatchDog  objects  are  shown  in  TABLE  6  below.  The 

attributes  list  needs  to be exhaustively  defined  before  the  UX  specification  can  be declared 

complete.  Most  attribute  values  will be presented visually somewhere  within  the experience. 

This  could  be in either  a read-only  or  editable  format.  The  main  exception  to this  statement 

is attributes  used  for  automation  or  to  prime  AI  systems.  In  this  case,  while  the  attributes 
might not  appear  on  screen,  they will  determine  decision  branches  within  the user  flow and 
therefore  still  need  to be enumerated  in the CM  definition. 

GRAMMAR 

43 

Cooking  Hints  and  Tips 
Here  are  some  cooking  hints  to  help you  prep  and  refine  the  ingredients  in step  1 and  step 
2 to optimize  the grammar  density. 

Hint  1—Exclude  metaphors  and  UI components 
1.  Ulcomponents  and  design  patterns  are  never  objects  or  attribute  names. 
2.  Metaphors  (e.g., desktop  or trash  can) are  not actions  or objects. 
3.  The  action  names  could  be candidates  for important  button  labels. 
4. 

Non-transactional  actions  should  be  excluded  from  the  grammar  (e.g.,  view,  expand 
and  browse). 

Hint 2—Leverage  the real  world 

Within  the  user  story  prose,  candidates  for Objects  will  typically  have  one  of the following 
characteristics: 

¢ 

e 

e 

« 

Physical  world  (car, person,  house) 

Organization  (company,  country,  religion,  bank) 

Container  (account,  budget,  catalog,  document) 

Mathematical  Model  (CAD engineering  drawing,  weather  forecast) 

Actions  can  also  be characterized  by how  users  experience  the  real  world.  They include: 

e 

« 

¢ 

« 

Physical  world  experience  (copy,  send,  share,  print) 

Changes  in the Organization  of things  (group,  align,  promote,  hire) 

Process  (buy, sell,  rent,  adopt) 

Mathematical  Algorithm  (transform,  rotate,  merge) 

Similar  to  choosing  actions  and  objects,  the  real  world  guides  the  identification  of 
Attributes.  Attributes  can  be found  in the following: 

e 

* 

¢ 

¢ 

¢ 

Physical  existence  (size, color,  location,  temperature) 
Organizational  membership  (department,  university,  citizenship) 

Social  structure  (type,  role,  name,  status) 

Biological  taxonomy  (breed,  species,  gender) 
Process  (animation  path, driving directions,  chemical  formula) 

A conversational  UI  like  Alexa  and  Cortana  should  be able  to  use  the  same  grammar  as  a 
GUI. 

44 

UX  MAGIC 

Dog 

People 

Organization 

Money 

( 

Cat compatible 

Dwelling type 

Educational  info  a 

Educational  info 

Educational  info 

fa 0 at a Ae 

Table  6: A partial  list  of MatchDog  object  attributes 

In the  attributes  for the  Dog object,  the  first  8 are  of the  entity  definition  type.  The  9™ 

attribute  is Eligible,  which  is a status  attribute  indicating  whether  or  not  a dog is ready  for 

adoption.  Eligible would  only appear  in an  administrative  UX.  The  prospective  owner  would 

never  see  the dog on  the website  unless  this  attribute  was  set  to  “yes”  in the system. 

Shared  Attributes 

All attributes  belong  to  an  object.  They don’t  exist  on  their  own  in either  natural  languages 

or  IxD.  Attributes  common  to  more  than  one  object  may  be  manipulated  collectively.  The 

scope  and  applicability  of common  attributes  will  depend  on  whether  the  selected  group  of 

objects  is homogenous  or  heterogeneous.  For  example,  a color  attribute  can  be  applied  to 
different  geometric  shapes  (e.g., box  or  circle)  as  well  as  a selected  portion  of text.  However, 
a font  style change  is only applicable  to the text  object. 

Attribute  Hierarchy 

Attributes  may  be  peers  of  each  other  or  organized  into  hierarchies.  For  example,  the 
hierarchy  of the physical  location  attribute  could  include  the following values  and structure: 

GRAMMAR 

45 

> Continent 

>  Country 

>  State  (province) 

>  County 

>  Street 

>  House  number 

As  noted  in  the  Theory  chapter,  humans  are  great  at  understanding  related  sets  of 
attributes.  Our  brains  are  optimized  for  this  kind  of pattern  recognition  and  hierarchical 
associative  storage. 

Recipe  Step 3—Prioritize 

The  first  two  CM  cooking  steps  convert  the  requirements’  functional  scope  into  objects, 

actions  and  attributes.  Every  action-object  pair  represents  a  user  task.  However,  these 

tasks  are  not  equally  important  to  either  the  user  or  the business  model.  Therefore,  explicit 

prioritization  decisions  must  be made  regarding  which  tasks  to make  prominent  and which 

tasks  can  require  navigation  to access  their  starting  point. 

Screen  real  estate  is limited  even  in products  of moderate  complexity.  A GUI  experience 

will  contain  many  screens  and  flows.  Prioritization  will  affect  not  only  screen  layouts  but 

also  the timing  of when  these  prioritized  tasks  appear  within  the user  flows. 

Grammar  prioritization  also  facilitates  a  critical  conversation  between  product 

management  and UX teams.  And...  it does  so  at the most  opportune  time,  the very beginning 

of the ideation  stage.  Experienced  designers  frequently bemoan  the fact that  late discussions 
and  misunderstandings  over  prioritization  cause  constant  UX  specification  rework.  Task 
(action-  object  pair) prioritization  before  the first wireframes  are  created  yields  a significant 
cost  savings  for the  entire  development  organization.  Doing  so  will  minimize  downstream 
chaos  and wasted  work.  This  is a huge side benefit  of the UX Magic  method. 

Top  priority  task  selection  must  be  informed  by  user  research,  facilitate  primary 
persona  goals  and  leverage  other  supporting  information  such  as  competitive  analyses. 
Never  guess  what  is  most  important  to  users.  You  will  be  wrong!  Again,  this  is  not  an 
audacious  claim;  it is just common  sense.  If you  need  higher  evidence,  please  note  that  the 
doctrine  of infallibility:  only applies  to the  Pope.  It was  not—and  will  never  be—extended  to 
UX  designers  for coverage  of either  their  analysis  or  invention  skills.  So, check  your  ego  at 

46 

UX  MAGIC 

the door on  this one  if for some  reason  you think you know better  than your users.  The task- 
prioritization  step  must  be a data-driven  activity,  not  an  intuitive  one.  The vast  number  of 
conflicting  data points you need  to consider  may astound  you,  as you will  see  toward  the end 
of this  section. 

Design  Decisions  Steer  User  Behavior 

The conceptual  model  prioritization  reflects  the designer’s  vision  for future  user  behavior 
regarding  task utilization.  It is not  a marketing  projection  of clickstream  traffic  through  the 
experience.  It is one  important  facet  of the envisioned  future  state  for the digital artifact  you 

are  inventing. 

Prioritization  decisions  made  in  framework  layer  1  will  influence  navigation, 
visualization  and  flow  design  in layers  2 and  3 just as  powerfully  as  the  underlying  object- 

action  grammar  itself. 

Three  Prioritization  Dimensions 

Let’s  start  with  a  snippet  of  theory  first.  Every  task  has  three  possible  prioritization 

dimensions: 

- 

- 

- 

Volume  of users  per task 

Frequency  with  which  the task  is performed  by those  users 

Financial  consequences  of task completion 

The  intersection  of these  dimensions  results  in the  six  unique  prioritization  categories 
depicted  in TABLE  7.  This  table  contains  a  separate  row  to  capture  the  financial  dimension. 
Depending  on  the product  domain,  it may  feel  more  logical  to  pivot the  financial  row  into  a 
column.  When  designing  eCommerce  and social  services  that  contain  advertising,  shopping 
or  lead  generation  revenue  sources,  I prefer  the  layout  shown  below.  For  medical  solutions 
and  many  enterprise  software  domains,  the  financial  row  can  be  eliminated  because  the 
product  is  monetized  through  purchase,  license  or  subscription.  In  both  medical  and 
enterprise,  it is rare  that  a specific  user  click will  deliver  revenue  into  the  software  vendor’s 
corporate  coffers. 

GRAMMAR 

AT 

—-  Volume 

By Many 
Most  users will  do  task  often 
e 

By Few 
F 
ew  users  do sig but those  who 

do do it often 

Most  users  do task,  but only rarely  | Few  users  do task,  and  only rarely 

Micro-revenue  generation  (e.g., 

Macro-revenue  generation  (e.g., 

advertising) 

paid  subscription) 

Table  7:  Six-category  task-prioritization  matrix 

Frequent 

Rare 

$ Financial 

Frequency 

3 

It should  be  obvious  that  every  product  UX  must  be  optimized  for  the  most  important 
tasks  and  push  the  less  important  ones  below  the  surface  to  minimize  initial  complexity. 
There  is no  difference  between  theory and  practice  regarding  this  optimization. 

The  upper-left  cell  in  TABLE  7  is  the  top-priority  zone.  These  are  the  tasks  that  you 

(the  designer)  desire  that  most  of the  users  do most  of the  time.  An  example  high-priority 

Frequent-By  Many  task  in  an  email  system  would  be  Read-Message  (action-object).  If this 

task  is not  super  easy,  the  application  will  be discarded  immediately.  An  example  of a Rare- 

By Many  email  task  is account  creation.  All  users  must  succeed  with  the  account  setup  flow. 

However,  this  task  will  occur  only  once  for  each  user  per  email  system.  Non-professional 

administration  tasks,  on  the  other  hand,  are  done  very  rarely  and  by only a small  subset  of 

the user  population. 

Navigation  Implications 

The navigation  implications  that  align with  the  six prioritization  categories  appear  in TABLE 
g. The  entry point for a high-priority  task should  be immediately  visible  on  the landing page. 
Most  importantly,  the  user  should  never  have  to  navigate  to find  the  entry  point  for a high- 
priority task.  It can’t be below  the page  fold  or  on  a secondary  screen.  Moreover,  the number 
of steps  to complete  a high-priority  task  should  be kept to the bare  minimum. 

————  More  visible 

By Many 

By Few 

Frequent 

Highly visible;  Few  clicks 

Barely visible;  Few  clicks 

Rare 

Barely  visible;  More  clicks  OK 

Hidden;  More  clicks 

. 

§ Financial 

A 

Fewer 

Clicks 

Display  on  highly traffic  pages 

Fill out  embedded  form 

Display  in banners  or inline  search 

Lead  to wizard 

results 

Table  8:  Navigation  implications  of the  prioritization  matrix 

48 

UX  MAGIC 

Money  Influences  Prioritization 

Revenue-generating  tasks  should  be  prioritized  separately.  They  need  their  own 
row  or  column  in  the  prioritization  matrix.  In  web  services,  there  are  two  categories  of 
user  engagement-derived  revenue.  The  first  category  is  micro-revenue.  These  are  small 
increments  of  money  derived  through  allocating  screen  space  to  advertising.  A  macro- 
revenue  event  would  be  when a user  signs  up  for  a  paid  subscription  or  provides  their 
identifying  information  to  a  sales  agent.  In  the  nonprofit  world,  a  micro-revenue  event 
would  be  a  small  donation,  while  a  macro-revenue  event  would  be  acquiring  corporate 

sponsorship. 

In  many  consumer  services,  there  is  an  ongoing  competition  for  prime  screen  real 
estate  between  high-priority  tasks  and  advertising.  In  portal-style  experiences,  there  can 
be  competition  between  multiple  business  units  (e.g.,  weather  vs  news)  within  the  same 

web  page.  Each  business  unit  will  have  their  own  revenue  targets  to meet.  In this  situation, 

you  can  expect  competing  product  managers  to  fight  not  only with  UX  but  also  with  each 

other  for  the  most  prominent  screen  placement  of their  content.  Not  meeting  a  business 

unit  revenue  target  means  somebody  does  not  get their  bonus  check.  Seriously,  the  layout 

on  a screen  not  only affects  corporate  profitability;  it can  also  affect  an  individual  product 

manager’s  pocketbook. 

Business  Model  Matters 

Business  model?  decisions  are  often  encapsulated  within  the  prioritization  matrix  as  well. 
Business  models  vary  across  software  industry  domains.  Do  you  need  users  to  spend  a 
substantial  amount  of time  in  your  service  to  generate  maximum  revenue?  Do  you  need 
to  optimize  for  user  productivity  and  facilitate  a  fast  exit  once  a  task  is  complete?  The 
former  reflects  the  business  model  for  advertising-driven  social  media.  The  latter  typifies 
enterprise  and  medical  apps.  Doctors  don’t  come  to work  to  use  electronic  medical  records 
systems.  They come  to practice  medicine.  Every  unnecessary  click  or  waste  of screen  space 
is an  economic  and usability  burden  to them.  When  these  same  doctors  view  their  Facebook 
page  at lunchtime,  they have  a different  set  of goals  and  expectations  with  regard  to  screen 
density  and prioritization. 

Nonprofit services  also havea business model.  “Nonprofit”  is  alegal tax status.  It does not 
mean  you don’t  need  money.  Revenue  generation  is often  a critical  nonprofit  organizational 
goal.  For  example,  on  a nonprofit  website  the  entry  point  for  the  donation  task  should  be 
ubiquitous.  Donating  money  may  not  be the  primary  reason  a user  comes  to  the  nonprofit 
website.  However,  once  they  arrive,  and  particularly  if they  receive  satisfactory  service, 

GRAMMAR 

49 

there  is an  immediate  opportunity  to solicit  a contribution.  A screen  design  supporting  this 
model  would  likely  place  a  persistent  Donate  CTA  button  in  the  global  page  header.  This 
reflects  the business  priority  overriding  the Frequent  by Many user  prioritization  decisions. 

Business  Strategy  Matters 

Deciding  which  personas  to  optimize  for is a strategy  decision.  This  decision  significantly 
changes  the  tasks  selected  as  top  priority  from  the  plurality  of user  stories.  It also  trickles 
up to the visualization  layer,  radically  affecting  which  design  patterns  are  chosen  and what 
content  is placed  within  them.  The  perceived  product  or  service  personality  the  instant  the 
landing  page  first  appears  will  also  be entirely  different  as  a result  of task prioritization.  So 
different...  it could  be day versus  night. 

The  interaction  between  UX  strategy  and  task prioritization  is illustrated  in two  equally 

valid  cases  for  MatchDog.  One  task  prioritization  emphasizes  education,  while  the  other 

emphasizes  adoption.  These  alternative  task-prioritization  matrices  are  shown  in TABLES 

9 and  10. 

If user  research  indicated  that  the  majority  persona  is not  confident  in their  ownership 

abilities,  then  an  education-focused  landing  page  could  help build  confidence.  This  strategy 

focuses  on  growing  the  population  of potential  owners.  A secondary  goal would  be to build 

trust  in the MatchDog  organization  to deliver  healthy  animals.  TABLE  9 shows  an  education- 

oriented  prioritization.  An  IxD  solution  supporting  this  strategy  might  start  with  a landing 
page  containing  a  community/news  feed  of happy  new  owner  narratives  combined  with  a 

library  of curated  ownership  educational  content. 

———_  More  visible 

Share  Owner/Dog  (stories) 

Adopt  Dog (Al match) 

Learn  Schedule  (classes) 

Adopt  Dog (Browse) 

a  ll 

Learn  Dog (breed  behavior) 

Adopt  Dog (Mutt of the  day) 

Fewer 

Clicks 

Learn  Owner  (qualifications) 

Learn  Organization  (about) 

Schedule  (meet  Dog) 

Donate  Dog 

os 

§ Financial 

Share  Owner  (profile) 
Donate  Money  $ 

hiner  aan 

Donate  $$$$ 

Donate  time  (volunteer) 

Schedule  (meet  Org) 

Table  9:  MatchDog:  Education  strategy  prioritization 
If  user  research  indicated  that  the  majority  persona  is  confident  in  their  pet-care 
abilities  and  has  previously  owned a dog,  then a strategy  to  maximize  adoption  volume 

50 

UX  MAGIC 

would  be  appropriate.  To  support  this  strategy,  the  alternative  landing  page  could  feature 
dozens  of cute  dogs to rapidly facilitate  choice.  Familiar  design patterns  used  in eCommerce 
for  catalog  browsing  and  searching  could  be  an  appropriate  solution  because  the  user 
already  knows  how  to  shop  and  what  they are  looking  for.  A secondary  goal for this  design 
could  be to position  the nonprofit  to compete  with  commercial  kennels. 

Fewer 

Clicks 

Frequent 

Rare 

§ Financial 

——————_  More  visible 

Adopt  Dog (Al match) 

Share  Owner/Dog  (stories) 

Adopt  Dog (Browse) 

Learn  Schedule  (classes) 

Adopt  Dog (Mutt of the  day) 

Schedule  (meet  Dog) 

Learn  Dog (breed  behavior) 

Share  Owner  (profile) 

Donate  Money  $ 

Donate  Dog 
a 
Learn  Organization  (about) 

Donate  $$$$ 

Donate  time  (volunteer) 

Schedule  (meet  Org) 

Table  10:  MatchDog:  Adoption  strategy  prioritization 

To  maintain  the  freshest  inventory  of  dogs,  a  business  strategy  could  be  to  actively 

market  the  adoption  of the  oldest  dog in the  kennel.  This  decision  would  add  an  additional 

task  into  the  upper-left  corner  of TABLE  10.  A possible  landing  page  layout  to  facilitate  this 

would  feature  a “Mutt  of the Day”  marketing  region  at the top of the page. 

In  addition,  if the  supply  of  owners  significantly  exceeds  the  inventory  of  available 

dogs,  then  gamification  is  an  option  to  leverage  the  competitive  nature  of  marketplace 

scarcity.  The prospective  owner  viewing the catalog will want  to secure  their new  dog before 

someone  else  falls  in love with  it. The  system  owner  goal would  be to minimize  cost  through 

a faster  adoption  cycle. 

Adding  gamification  in  the  education-focused  experience  would  be  suicidal.  It would 
likely drive  MatchDog  into  bankruptcy  for reasons  that will be explained  later in the applied 
game  theory chapter. 

Advanced  Cooking  Skills 

Following  the  3-step  recipe  is just the  beginning.  Our  goal  is to  create  a conceptual  model 
worthy of a Michelin  4-star  restaurant  rating. There  are  several  additional  advanced  cooking 
skills  that  you  must  master.  They come  into  play as  you  iterate  through  the CM possibilities 
to arrive  at the one  with  the lowest  cognitive  load that you wish  to serve  to the user. 

GRAMMAR 

51 

These  advanced  cooking skills  each  focus  on  refining a particular  grammar  aspect.  They 

are: 

1. 

Pivot  objects  and  attributes  for compression. 

2.  Fine-tune  each  actions  role. 

3.  Tune  the attribute  hierarchy. 

4.  Provide  end  user  personalization  for improved  flexibility. 

Let’s  review  each  of these  areas  in depth now. 

1. Pivoting  Objects  and Attributes 

As noted earlier, in theory, there willbe aplurality of valid solutions to everycreative challenge. 
This  is certainly  true  with  conceptual  model  definition.  There  are  many  situations  where 
functionality  and  content  can  either  be  represented  as  a primary  object  or  as  an  attribute 

of another  object.  Sometimes  the choice  will be driven  by the prominence  of that  content  in 

relation  to the user’s  goals  and the purpose  of the application. 

Comparing  the  native  photo  management  experiences  from  the  Mac  and  MS  Windows 

illustrates  two  different  CMs  for essentially  the  same  application.  The  Mac  screen  is shown 

in FIGURE  8, and  the Windows  Live  Photo  Gallery  screen  appears  in FIGURE  9. 

The  Mac  experience  visualizes  photo  collections  with  a  parent  Album  object.  Photos 

themselves  can  be considered a collection  of peer  objects.  An  album  is defined  manually  by 

the  user  for  any  theme  they  can  imagine.  The  term  Library  is used  to  hold a collection  of 

dynamic  attribute  filters.  By the  way,  this  label  name  choice  does  not  make  sense  to  me. 

Some  attributes  categories  are  automated,  such  as  Places  based  on  geo-coding  and  People 
based  on  facial  recognition.  Membership  in other  attribute  categories  is user-defined,  such 
as  Favorites.  They result  from  a specific  user  action  to change  the on/off value  of the favorite 
attribute  per photo.  The Mac  adorns  the objects  in the sidebar with  the folder  icon  to indicate 
a collection.  It also  contains  a Project  object which  organizes  photos  into  slideshows.  Again, 
the name  chosen  here  could be more  semantically  logical.  It also  redundantly  uses  the folder 
icon.  This  is a mistake  you will  learn  not  to make  in the  Elegance  chapter.  Any specific  icon 
symbol  should  only map  to one  object  or  action,  certainly  not  to two  different  objects. 

By) 

UX  MAGIC 

eee  <  «—-—@B 

mye 

pbetes ity, 2012 

Library  of 

i>)  Memories 

i 

Show  as Memory 

i 

fiters  | | $m 

&  People 

© imports 

or Oras 

Album 
t 
O b 4 

Gk 
J 

Project 
Object 

| My  Albums 
. car iPhoto  Events 
B France-taly 2. 
{  Bluestar  mobile 
ni 
E93  MotionxX 
£5  iPad  Screen  s 

= 
4 

™ 

£ 

, 

&)  Phone  Screen 
Halo Mobile  5... 

= 

¥ 

{|  My Projects 

{i 10 People i 

My  Albums 

@ 

4 

; 

Q 

: 

Showing:  All items’ 

_ 

Al . 

= 

nr 

= 

— 

ab  eee  af vac be  an == a. cA | : 

SS  TORO 

et 

STAVE 

OS PRE  PES  NL  PI ea 

Figure  8: Apple  Photo  Organizer 

The now-defunct  Windows  Live  Photo  Gallery used  attributes  (aka Tags) to model  multi- 

dimensional  sets  of  related  photos.  Temporal  and  geographic  attributes  were  extracted 

from  the  camera-supplied  metadata.  Descriptive  tags  are  assigned  manually  during  photo 

import.  At the  time  this  screenshot  was  taken,  facial  recognition  was  not  implemented,  so 

people  tagging  appears  to be done  manually.  In the  Live  Photo  Gallery  conceptual  model,  a 

single  photo  can  have  many  tags  and  be affiliated  with  many  virtual  collections.  A photo  of 

your feline  friend  can  have  a tag of “cat”  and  a tag of “summer  home.”  It can  even  have a tag 
of “family.” 

The  Tag inventory  is presented  in the  UI  tree  control  on  the  left  side  of FIGURE  9, anda 
property  sheet  for managing  tag content  for the  selected  photo  is placed  on  the  right side  of 
the  screen.  The photo  objects  themselves  dominate  the middle  of the screen. 

There  is no  persistent  container  object  like  the  album  in the Mac  photo  experience.  The 
only persistent  container  is the Windows  file system  accessed  through a different  OS screen. 

GRAMMAR 

53 

Make 

Wide show 

Extras + 

People  tags 

Add  people  tags 

That's  me! 

Descriptive  tags 

Add  descriptive  tags 

Curly 

Dom 

Caption 

Add  caption 

information 

take 

048.1PG 
10/22/2007 
601  2M 

Add  an  author 

OD Alaska  Trip 
© Ashland  Trp 06 
J hasstrahe 

OD Aviva  New  York 
J Back  East  03-04 
2 Camp  Winnarainbow 
J  Carmel  Monterey  09 
J  Caz 08 
~  Gantt 

J  Caz 05 
J Cazz  BUSD  Weekend 
>  Colorado  Trip 
> Disneyland  Trip 
2 England 
D E's Mth 
> Fort  Bragg 
D Fort Ross 

Organized  by tags  (not 
folder  containment  and 
not  albums) 

Figure  9:  Microsoft  Photo  Organizer 

The  current  native  photo  application  in Windows  10  has  replaced  this  attribute-driven 

visualization  with  one  more  similar  to the Mac.  In fact, it uses  a Collection  object to represent 

all photos  available  and an Album  object to represent  user-defined  subsets.  My research  into 

the  differences  between  the  old  and  new  MS  photo  experiences  found  message  boards  with 

many  unhappy  users.  It’s  OK  to  make  a huge  object  to  attribute  (or vice  versa)  pivot  before 

the  first  version  is released.  After  release,  any  significant  conceptual  model  change  causes 
major  disruption,  even  if in the  long  run  it is an  improvement.  This  is another  reason  we 
need  to work hard  and get it right the first  time. 

MS users  invested  time  to create  their  personalized  tagging  systems  in the older  design, 
and  there  is no  transfer  of training  from  the  old  version  to  the  new  one.  For  power  users, 
there  appears  to  be a loss  in  capability.  Technically  the  tags  remain  in  the  older  photo’s 
metadata,  but  I could  not  find  a way  to  browse  or  search  on  those  old  tags  inside  the  new 
experience.  Perhaps  I just missed  it. 

54 

UX  MAGIC 

Pivots  Should  Lead  to Simplification 
Let’s  practice  this  idea  of object-attribute  pivoting  to  make  it really  concrete.  Several  CM 
ACM  simplification  pivot will  be illustrated 
alternatives  exist  for the MatchDog  service  UX. 
via two  alternatives  for supporting  the education  requirement: 

1. 

Parent  education  Object versus, 

2.  Education  Attribute  for all object  types 

ACM  with  education  as  an  object  row  is shown  in TABLE  11.  This  implies  that  education 
would  have  its  own  independent  experience  branch  probably  with  a top-level  entry  in the 
header  tabs/menus.  This  centralization  decision  has  two  potential  disadvantages.  First,  it 
could  cause  duplication  within  the  Search  experience  because  the  various  education  pages 

would  need to replicate  the object types  as  information  categories.  Finding  a Dog would be in 

one  place,  while  learning  about  that  dog’s breed  would  be in another  section  of the website. 

The  second  disadvantage  is  that  the  explicit  Learn  action  only  applies  to  the  education 

object,  leading  to a less  dense  conceptual  model  definition. 

Objects 

Donate 

Adopt 

Schedule 

Share 

Table  11:  CM  with  educational  materials  as  an  explicit  Object 

An  alternative  CM  is shown  in TABLE  12.  It also  contains  a Learn  action.  In this  case,  the 
Learn  action  could  be  implicit.  A button  labeled  “Learn”  is not  needed  in  any  screen.  The 
functional  requirement  can  be  met  by embedding  the  relevant  educational  content  into 
every  dog detail  screen  Then  the user  can  just browse  this  educational  content  alongside  the 
dog specific  page  context  or  skip over  it if not  interested. 

Objects 

Donate 

Adopt 

Schedule 

Share 

People 

: 
[organization [___x 

= 

Table  12:  CM  with  educational  materials  implicit  as  an  Attribute  required  for the  Learn  Action 

In  order  to  complete  the  CM  exercise  started  in  TABLE  9,  educational  content  must 

become  an  attribute  of every  object  (column)  as highlighted  in red in TABLE  13 below. 

GRAMMAR 

55 

Membership 

ae 
Inventory 

Money 

Sponsporship 

Profession 

Family  (many values) 

CEO 

Employees 

Support  a dog 

Educational  info 

Table  13:  Education  as  a common  attribute  across  several  objects 

Attribute  inventories  are  a  useful  checklist  tool  when  you  start  sketching  detailed 

screens.  We  will  begin  sketching  in  the  next  chapter—don’t  start  now.  If  everything 

in  the  attribute  list  is  not  on  your  object  detail  screen,  you  have  not  met  the  functional 

requirements  and need  to add  space  for these  fields. 

Don’t  be alarmed  that  you  will  routinely  revisit  the  attribute  lists.  This  is a natural  part 

of the  process.  You  will  want  to  resynchronize  the  attribute  list  whenever  you  decide  to 

pivot  objects  and  attributes  as  the  CM  definition  evolves.  Another  natural  time  to  revisit  it 

is during  the  selection  of design  patterns  (next  chapter).  The  optimal  pattern  may  imply  a 

pivot  for the  content  to fit properly  within  it. 

Live  with  Ambiguity 
The  duality  of representing  content  as  either  objects  or  attributes  is  one  of  the  hardest 
aspects  of CM  to internalize  as  you  learn  to practice  it. This  is particularly  true  if you  prefer 
a set  of rigid rules  to  structured  creativity.  At first,  this  ambiguity  may  be troubling.  As you 
gain experience  building  conceptual  models,  it will become  a natural  aspect  of your solution 
space  exploration. 

Although  one  alternative  MatchDog  CM  presented  above  seems  superior,  this  was  not 
intentional.  Sometimes  there  can  be  alternative  CMs  defined  with  similar  cognitive  load 
calculations.  If there  is  no  obvious  winner  regarding  simplicity,  defer  until  later—don’t 
force  yourself  to  choose  right  away.  I recommend  carrying  the  best  alternatives  forward 
into  the visualization  framework  layer.  At this  early phase,  it is very  inexpensive  to pursue 
parallel  alternatives  further.  A final  decision  based  on  user  feedback  facilitated  through 
early  sketches  or  a  quick  prototype  will  support  a  data-driven  decision  for  which  CM 

56 

UX  MAGIC 

alternative  to carry  forward  into  the execution  stage. 

Philosophically,  I recommend  the perspective  articulated  by Paul  Saffo?  of the Palo Alto- 
based  Institute  for  the  Future  when  it comes  to  living  with  ambiguity.  Paul  recommends 
when  professionally  envisioning  the  future  to  have  “Strong  opinions,  weakly  held.”  To  wit... 
fight  to  protect  the  integrity  of your  conceptual  model,  but  never  be  afraid  to  revisit  it in 
order  to  facilitate  a simplification.  That  simplification  opportunity  could  only  appear  later 
during visualization  or  flow  design  as  you progress  toward  the full product  IxD. 

2. Fine-Tune  the Action  Anatomy  and  Morphology 

The next  advanced  cooking  skill  is learning  to finely slice  and  dice  the  actions.  It requires  a 
very  sharp knife  and a bit of micro-interaction  logic. 

In  recipe  step  one  for  grammar  construction,  the  notion  of  an  action’s  role  was 

introduced.  The  role  dimension  indicates  whether  the  action  is transactional  in nature  or 

not.  You  will  recall  that  non-transactional  actions  should  be  left  out  of the  CM  grammar. 

They  still  need  to  be  managed  consistently.  Fortunately,  their  form  and  behaviors  are 

typically  embedded  inside  UI control  code,  so  you  don’t  have  to worry  about  them  too  much. 

However,  Role  is only one  of three  action  technical  dimensions.  There  are  more  required 

for precise  definition. 

In  practice,  the  complete  IxD  action  definition  contains  two  more  dimensions,  Scope 

and  Context.  Scope  characterizes  the  action’s  relationship  with  the  available  objects  in 

the  system.  An  action’s  Context  defines  the  conditions  required  for it to become  enabled  or 

disabled.  Understanding  how  these  three  action  dimensions  interoperate  is key to  the  rest 

of this book. 

The  combination  of Role,  Scope  and  Context  determine  the  action’s  optimal  placement 
on  screen  as  well  as  its  behavior.  It  also  influences  which  design  patterns  will  most 
effectively  communicate  the action’s  intention  to the user. 

The  complete  action  specification  includes  the following  dimensions: 

Role: 

* 

* 

Transactional—moves  the task toward  completion  (e.g., copy,  buy). 

Non-transactional—changes  UI view,  not  the data  (e.g., expand,  zoom). 

Scope: 

- 

- 

Local—applied  to a specific  item  displayed  or  selected  in the screen. 

Global—acts  on  the parent  container  object  (e.g.,  a document  or an  account). 

GRAMMAR 

57 

Context: 

- 

- 

- 

- 

_Explicit—user  must  select  an  item  or enter  content  to enable  the action. 

Implicit—the  item  can  be inferred  via screen  position  or object title  text. 

Invisible—the  action  must  be learned  and has no  visual  affordance. 

Direct  manipulation—action  is inferred  by object  drag-and-drop  targets. 

In  the  definitions  above,  I use  the  ambiguous  word  “item”  because  an  action  may  be 
applied  directly  to  an  object,  or  indirectly  to  change  an  attribute  value  of an  object.  When 

properly  designed,  the  visual  combination  of  screen  location,  proximity  to  content,  UI 

control  type  and  label  name  precisely  communicate  what  the  purpose  of each  action  is to 

the user. 

Local  Versus  Global  Actions 

FIGURE  10  from  LinkedIn  illustrates  the  action  Scope  dimensions.  In  FiGuRE  10,  the  Ignore 

and  Accept  actions  are  local.  They  only  apply  to  the  person  in the  circular  image  sitting  on 

the  same  light-blue  background  color.  Manage  All  is a global  action  that  leads  to  an  object 

list of all pending  invitations  so  they can  be acted  on  in bulk. 

Invitations  (1) 

Global  action 

— 

Manage  all 

Shivam  Singh 
Senior  UI Designer  at Q3  Technologies 
GD  Zhenai  Cai  and  22  others 

Ignore 

Figure  10:  Global  and  local  actions  in a  single  panel  (LinkedIn) 

Local  action 

Implicit  Versus  Explicit Actions 

FIGURE  11  shows  a  portion  of  the  LinkedIn  embedded  messaging  functionality  to 
illustrate  the  action  Context  dimension.  At  the  bottom  of the  frame  are  local  actions  that 
infer,  based  on  their  position,  that  they  implicitly  apply  to  the  conversation  in the  thread 
above  them.  The  Send  action  button  explicitly  requires  that  there  be content  inside  the  text 
entry control  positioned  above  it before  it will become  enabled.  Its position  also  implies that 

58 

UX  MAGIC 

this  Send  action  is local  to that  one  comment  only. 

A global  action  icon  is presented  in  the  upper-left  corner  in  FIGURE  11  to  create  a  new 
message.  It is global,  and  not  related  to  the  conversation  thread  in  the  main  frame.  This 
icon  could  be deployed  anywhere  within  the  LinkedIn  experience.  It does  not  infer  context 
from  its position  in the grid.  It is  a starting  point  for a new  flow  creating  an  instance  of that 

transactional  task. 

Invisible  Actions 
Some  actions  have  no  visual  affordance  at all. An  example  is the  ubiquitous  pinch-to-zoom 
gesture  on  touch  devices.  The  object  for  the  non-transactional  Zoom  action  is  implicitly 
assumed  to  fill  an  entire  screen.  Realtime  visual  feedback  only  begins  after  the  action 

commences.  The  disadvantage  of this behavior  is that  the  user  must  know  of its existence  in 

advance  and  recall  it from  memory.  Hidden  actions  of this  sort  must  be learned  via  online 

tutorials  or  demonstration  by other  users. 

Viaic  AIT 

°  ‘habia *  6d  ag 

Global  action 

https://vimeo.com/album/2488675/video/86728161 

(new  message) 

Dan... 

Explicit  Local 
action  to  play 
embedded 
video 

Keynote  Dan  Rosenberg  -interaction14 

meo.com 

Local  action 

eal Thanks  ( Sounds 

. 

: 

Write 

a  message  or  attach 

a  file 

“~ 

Local  actions 
(Reply)  with 
predefined 
attribute 
(text) 

Local  action 

FE)  @  aF  © 

Send 

Figure  11:  Local  actions  inside  panel;  global  new  message  icon  left  of  the thread 

The  smartphone  Shake  gesture  is an  action  with  no  starting  visual  affordance  at all.  In 
Google  Maps  on  the  iPhone,  the  shaking  gesture  invokes  the  Feedback  action  as  shown  in 
FIGURE  12 below. 

GRAMMAR 

59 

SHAKE 

Explore  Campbell  > 

Restaurants 

Coffee 

Bars 

Events 

Report  a data  problem 

©  ©  4)  e  Menu  panel 

Add  a missing  place 

Attractions 

Hotels 

Parks 

More 

ea  eee 

© 

qi 

cS) 

appears 

ee  een 

Dismiss 

Before 

After 

Figure  12:  Feedback  menu  appears  when  you  shake  the  iPhone 

The iOS UX style guide specifies  that the Shake  gesture  invoke  the Undo  action  as  shown 

in  FIGURE  13.  While  only  a  few  apps  implement  the  Shake,  the  inconsistency  caused  when 

different  apps  use  the  same  gesture  to  mean  different  things  damages  overall  platform 

learnability. 

60 

UX  MAGIC 

Figure  13:  The  iOS  UI  style  guide  Shake  gesture  specification 

Direct  Manipulation  Actions 

A GUI  action  can  also  be  invoked  via  drag-and-drop  behavior.  For  example,  dragging  an 

email  from  the  inbox  to  a specific  folder  invokes  the Move  action  with  two  explicit  objects 

participating.  The first object is the email itself, and the second  is the drop target represented 

by the  destination  folder  icon.  Within  the  typical  email  experience,  both  messages  and 

folders  are  objects  in the conceptual  model  grammar. 

In  touch  devices  such  as  tablets  and  phones,  a drag  gesture  can  start  offscreen  in the 

bezel  area  to  invoke  an  action  that  does  not  need  a  drop  target.  Since  no  object  selection 

occurs  in advance,  the  action  will  be global,  implicit  and  non-transactional.  This  behavior 

typically  invokes  a  View  action  to  access  an  OS  native  dashboard,  control  palette  or 

notification  panel. 

3. Attribute  Hierarchy  Tuning 

During  the  ideation  and  execution  stages,  grammar  refinement  may  focus  on  balancing  the 
number  of attribute  categories  versus  hierarchy  depth.  This  depth  versus  breadth  tradeoff 

GRAMMAR 

61 

can  affect  usability.  Wide  hierarchies  with  fewer  items  in  each  branch  are  recommended 
over  deep hierarchies  with  fewer  top-level  categories‘.  This  avoids  deeply  nested  attribute 
sets.  As  product  design  progresses  and  content  (number  of attributes)  increases,  this  is a 
good place to keep an  eye  on  for simplification.  It has  implications  for both  control  selection 
and navigation  in the upper  framework  layers. 

4. Personalize  for End  User  Flexibility 

Our  final  advanced  cooking  skill  is  learning  how  to  let  users  collaborate  with  you  in  the 
kitchen.  Task  prioritization,  no  matter  how  data-driven  implements  a  one-size-fits-all 
policy.  On  a great  day, this  policy will  satisfy the  80/20  rule.  This  rule  sets  the success  bar at 
effectively  delivering  the high-frequency  subset  of tasks  (typically  20%  of functional  scope) 

that  80%  of the user  population  uses  routinely. 

For  consumer  products,  the  80/20  sweet  spot  is  generally  sufficient  for  commercial 

success.  The  remaining  consumer  tasks  can  require  deeper navigation  to discover.  However, 

for  creative  and  enterprise  tools  as  well  as  clinical  systems  this  is  not  good  enough.  In 

these  heavyweight  professional  products,  users  are  engaged  for hours  at a time  in a variety 

of complex  tasks.  They  have  role-  and  goal-specific  task  subsets  that  change  as  the  day 

progresses.  Doctors  can  deal  with  patient  chart  preparation  in  the  morning  and  billing 

in the  late  evening.  These  are  different  tasks  with  different  content  even  though  they  are 

applicable  to  the  same  patient  object.  So,  even  for  an  individual  power  user  a private  one- 

size-fits-all  configuration  can  be insufficient. 

Fortunately,  modern  GUI  implementations  facilitate  end  user  personalization.  Many 

types  of personalization  are  beneficial  to both  novices  and  experts. 

IxD  personalization  can  take  place in the lower  three  framework  layers with: 

1.  Grammar  reprioritization  via content  shortcuts. 

2.  Visualization  alternatives  (e.g., table  versus  card  patterns,  hide/show). 

3.  Flow (wizards  for novices  with  direct  manipulation  for experts). 

Visualization  and  flow  personalization  are  covered  in their  respective  chapters.  Within 

the grammar  layer personalization  is limited  to a small  set  of UI mechanisms. 

62 

UX  MAGIC 

Only  Prioritization 

Grammar  Is  Sovereign; 
Personalized 
Only one  conceptual  model  grammar  should  ever  exist  within  a product  or  service  design! 
Never  implement  alternative  conceptual  models  and  allow  the  user  to  flip between  them. 
This would be equivalent  to creating  a transportation  system  where  driving on both the left- 
hand  and the right-hand  side of the road  changes  intermittently  during the day. Only chaos, 
death,  lawsuits  and  extreme  cognitive  dissonance  would  result. 

Should 

Be 

However,  task  prioritization  can  be  personalized  to  improve  access  and  efficiency 
for  all  users  without  increasing  cognitive  load.  There  are  both  manual  and  automated  UI 
mechanisms  that  support  real-time  task reprioritization. 

The  most  common  manual  reprioritization  mechanisms  are  bookmarks  and  favorites. 

Both  are  attribute  states  of an  object.  When  collected  into  a  menu,  they  provide  a  proxy 

action  (shortcut)  to  navigate  to  a specific  location  or  object.  Proxy  actions  don’t  belong  in 

the  grammar  matrix  and  don’t  introduce  noticeable  cognitive  load.  They  do  improve  end 

user  efficiency,  assuming  the  entry  point  for  retrieving  them  is positioned  for  rapid  access 

within  screen  designs. 

An  automated  reprioritization  UI  mechanism  introduced  decades  ago  is  the  Most 

Recently  Used  (MRU)  menu/list.  The  MRU  keeps  track  of what  objects  the  user  selects  and 

assumes  recurring  access  is desired.  Typically,  it will contain  a list of the most  recent  five to 

seven  items.  This  works  particularly  well  for  documents,  spreadsheets,  photos  and  Sketch 

files.  In  the  MRU,  the  user  has  identified  their  objects  of interest  through  prior  navigation 

behavior.  The MRU  mechanism  provides  a proxy action  pointing to  a known  object instance. 

Adaptive  interfaces>  are  an  extreme  case  of  reprioritization  automation.  They 
dynamically  modify  the  location  and  visibility  of official  grammar  actions  positioned  in 
menus  and  on  toolbars.  Algorithms  make  these  location  modifications  based  on  frequency 
of use  or  user  roles  assumptions.  Don’t  ever  do  this!  HCI  research  has  consistently  shown 
that  adaptive  interfaces  cause  confusion  for  both  novice  and  expert  users.  They  do  not 
reduce  complexity  as  desired;  they  actually  increase  it. Adaptive  interfaces  have  not  been 
successful,  because  the  activity  of repetitive  GUI  target  selection  for  actions  shifts  from 
cognition  to  muscle  memory  based  on  screen  position  not  function  or  label  name.  Users 
don’t  look  closely  at  menu  names  or  button  labels  after  they  have  become  familiar  and 
comfortable  within  an  application.  This  leads  to errors  and  irritation  when  action  locations 
move  unexpectedly. 

GRAMMAR 

63 

Iteration  Uber Alles 

Grammar  definition  is always  iterative.  It does  not  stop  when  you  finish  this  chapter.  The 
upcoming  visualization  chapter  explains  how  different  design  patterns  are  optimized  for 
various  combinations  of object,  action  and  attribute  presentation.  There  are  many  design 
patterns  to choose  from.  Sometimes  the  most  appropriate  pattern  will  benefit  from  a small 
degree  of grammar  refactoring  to  really  make  it sing. Visualization  optimization  may  lead 
you  to back  up a step  and  pivot  objects  into  attributes  or  vice  versa.  This  is OK.  Remember 
Saffo’s  mantra:  “Strong  opinions  weakly held.” 

Remember,  we  need  to remain  Agile even  though  this word  causes  most  of us  acid  reflux. 
Agile requires  iteration.  Ambiguity  will be greatest  at the start  of this  iterative  process.  Your 
job  is  to  progressively  reduce  ambiguity  over  time.  This  is  perhaps  the  most  important 
survival  skill  in the  IxD job description. 

I promise  you  that  in  spite  of ambient  ambiguity  the  puzzle  pieces  will  coalesce  into  a 

nice  tight package  as  you  progress  toward  completion.  By applying  your  talent  to minimize 

complexity  at  this  early synthesis  stage,  it will  greatly  benefit  everyone  with  a better  design 

and  increase  the  probability  of commercial  success.  You  will  also  get  to  this  laudable  end 

goal much  faster  than  using intuition  and argument  as  your  cooking  fuel. 

If you  wish  to  practice  as  you  proceed  through  this  book,  now  is a  good  time  to  visit  the 
IDF  UX  Magic  exercise  web  page’.  | recommend  you  stop  and  try to  apply  each  chapter’s 
knowledge  before  proceeding  onward.  You  really  won’t  internalize  the  method  without 
practicing  it on  this sample  project or one  of your own  invention. 

You  will find  detailed  instructions,  steps  and  templates  to guide you  on  the website’®. 

Don't start  sketching  just yet. You’ll  need  to wait  until  after you  read  the entire  Visualization 
chapter.  Just  focus  on  conceptual  model  definition  for now. 

If you  do start sketching  in order to complete  this abstract  CM exercise,  you  will  be asked  to 
return  your  lightsaber  and  exit the Jedi  academy.  You  can  apply for readmission  at a future 
date. 

64 

References 

UX  MAGIC 

1 

Wikipedia  (2019)  Papal Infallibility:  htt 

2 

Rosenberg,  D.  (2018)  The  Business  of UX  Strategy,  Interactions  Magazine,  March-April 

issue. 

Saffo,  P.  (2008)  Quote:  https://www.saffo.com/02008/07/26/strong-opinions-weakly- 
held/. 

Morville,  P.  & Rosenfeld,  L. (2007)  Information  Architecture for the World  Wide  Web,  3rd Ed. 

Wikipedia  (2019) Adaptive  User  Interfaces:  https://en.wikipedia.org/wiki/Adaptive_user 

interface. 

Rosenberg,  D.  (2019)  MatchDog  Project  Brief,  Interaction  Design  Foundation:  https:// 

www.interaction-design.org/literature/article/matchdog-project-brief 

Rosenberg,  D. oe Build esis  Bin ae liege Interaction  sires Foundation: 

Rosenberg,  D.  (2019)  MatchDog  Build  Your  Portfolio  Project:  Preliminary  Analysis  and 

oe Model  rela  Interaction  tip Foundation:  ee ak interaction- 

analysis-and-conceptual-model-definition 

CHAPTER  5 

Visualization 

Visualization 

Grammar 

Name  These  Three  Artists... 

Can you identify the artists  who painted  each  of these  paintings?  Look at each carefully;  take 

your time.  Do not  resort  to AI image-recognition  technology  to answer  this  question.  That’s 

cheating. 

1901 

1921 

Figure  14:  The  artist  quiz 

66 

UX  MAGIC 

On  the  surface,  the  paintings  in  FIGURE  14  seem  quite  different  in  style,  format  and 
palette.  In  fact,  they  are  not.  Who  were  the  three  artists?  Everyone  should  immediately 
recognize  the  center  painting  as  a  Picasso.  What  may  surprise  you  is that  he  also  painted 
the  canvases  to  the  left  and  right.  What  is even  more  interesting  to  me  is that  in the  1921 
painting  he moved  away  from  Cubism,  the  style that  made  him  famous.  Remember  Saffo’s 
quote,  “Strong  opinions  weakly  held”?  Seems  relevant  again here,  does  it not? 

These  paintings  all  share  the  same  conceptual  model.  Seriously.  Look  at  them  more 
closely  again.  They are  all portraits  of seated  people  facing  to the  left.  The  light source  is in 
the  same  upper-left  quadrant.  The  clothing  colors  and  textures  are  similar.  What  Picasso, 
like  all  great  artists,  did  was  manipulate  visualization  patterns  depicting  time  and  space, 
often  reapplied  to the  same  subject  matter  and yielding  very  different  artistic  expressions. 

Optimal  visualization  of your  IxD  conceptual  model  requires  the  same  dexterity  that 

Picasso  demonstrates  in  mapping  compositional  grammar  to  visualization  in  these  three 

paintings. 

Fortunately,  in IxD  this  is easier  to achieve  than  in fine  art.  In UX  design,  we  have  many 

highly evolved  patterns  to choose  from.  These  patterns  have  been  refined  through  usability 

testing  and  field  deployment  feedback.  Also,  being  different  from  other  artists  is not  our 

goal; UX consistency  is. 

You  don’t  have  to  invent  your  own  patterns  to  be  an  IxD  Jedi.  The  UX  elders  who 

contributed  the  original  GUI  patterns  we  have  used  for  decades  deserve  our  gratitude. 
They  certainly  left  an  enduring  contribution  to  HCI.  One  famous  example  is Larry  Tesler’s 
invention  of cut/copy/paste  in  the  1970s".  The  fact  that  this  invention  was  before  most  of 
you,  dear  readers,  were  born  has  not  gone  unnoticed.  In fact,  it is one  of my motivations  for 
writing  this  book. 

The  IxD  framework  visualization  layer  defines  the  geometric  surface  of  a  GUI. 
However,  by itself  this  layer  is only a partial  expression  of the  complete  experience.  Above 
visualization  sits  the  flow  layer.  Experience  flow  defines  the  navigation  path  through 
screens,  over  time,  that  the  user  must  follow  to  accomplish  their  goals.  In this  chapter,  we 
will  focus  specifically  on  IxD  visualization.  The  following  chapter  will  illustrate  how  user 
flow choreographs  the pathways  between  the GUI  patterns  you  are  about  to learn. 

Where  Existing  Pattern  Libraries  Fail 
Many  GUI  patterns  have  evolved  over  decades  of software  implementations.  Their  volume 
and  variety  are  cataloged  in  many  books?34  and  websites  dedicated  to  the  “UI  patterns” 
topic. A curated  top 10 list of UI pattern  collections  can  be found  at the IDF website>.  The best 

VISUALIZATION 

67 

of these  books  and websites  are  a legitimate  resource. 

But...  they all have  a common  flaw! 

To  start,  they are  all curated  by either  appearance  similarity  or  task  commonality  (e.g., 
login,  create  profile).  None  integrate  the family  of UI patterns  into  a comprehensive  system. 
More  importantly,  none  of them  contain  an  underlying  CM  grammar.  Any  process  that 
arbitrarily  borrows  from  pattern  libraries  is prone  to  the  Frankenstein  effect.  The  end-to- 
end experience  that  results  will have  serious  inconsistencies  in both  structure  and behavior. 
This  piecemeal  pattern-copying  scenario  guarantees  suboptimal  usability. 

Magic is Better 

UX Magic integrates  IxD semantics  into pattern visualization  unlike  any approach  previously 

proposed.  As a result,  its scalability,  modularity  and flexibility  as  a method  are  unsurpassed. 

It is NOT  another  style guide or  alphabetic  catalog  of the standard  GUI  parts  bin. 

Where  You  Put Things  Matters! 

Every  screen  region  must  have  a  semantic  meaning.  Screen  regions  can’t  be  arbitrarily 

allocated  for  different  purposes  across  an  experience.  Geometric  regions  organized  into  a 

consistent  logical  grid guide the  consistent  placement  of local  and  global  actions  as  well  as 

objects. 

However,  if you  currently  think  of grids  purely  as  a  graphic  pixel-alignment  activity, 
you  are  about  to  discover  an  IxD  alternate  reality.  You  must  marry  grids  and  grammar 
together  for coherent  IxD.  Design  patterns  and  grammar  must  also  be similarly  united  in a 
long-term  relationship. 

Visualizing  Interaction 

In the middle  of the  ideation  stage,  creative  activity  should  shift  to the visualization  layer of 
the  UX Magic  framework.  The  grammar  has  been  defined  and  refined.  Now  users  must  see 
and touch  it. 

The Magic  recipe  for IxD  visualization  has  four  steps: 

1. 

2. 

Define  the  semantic  grid. 

Select  appropriate  design patterns. 

3.  Craft  the design  language. 

4.  Choose  the UX architecture. 

68 

UX  MAGIL 

Each  of  these  4  steps  maps  design  pattern  levels  of  increasing  granularity  to  the 
conceptual  model  grammar.  Optimal  visualization  of the  grammar  continues  our  mission 
of  minimizing  cognitive  load.  Semantically  inappropriate  pattern  selections  at  the 
visualization  level  will  negatively  impact  usability.  Again,  I am  not  referring  to  graphic 
design here.  That  is a separate  topic covered  later  in the Elegance  chapter. 

This  chapter  is the  longest  and  most  detailed  in the  book.  Don’t  rush  through.  Look  at 
each  example  screen  and  table  closely  as  you  read.  When  you  complete  this  chapter,  you 
will  understand  how  to define  semantic  grids,  select  appropriate  UI  patterns,  map  them  to 
the  CM  grammar  and  interoperate  across  all  5 IxD  pattern  levels.  When  you  master  this 
material,  your  design  sketches  will  materialize  into  a coherent  system  faster,  with  higher 
quality  and  with  fewer  screens.  Your  conceptual  model  definition  will  come  to  life  as 
brilliantly  as  any  Picasso. 

Recipe  Step  1—Define  the Semantic  Grid 

Graphic  pixel  grids  promote  brand  consistency  first,  attractiveness  second  and  perhaps 

usability  third.  If the  pixel  grid specification  includes  reusable  page  templates,  that  can  be 

helpful,  but  only if the UX  team  sets  standards  for what  goes  where  across  the template  set 

in order  to enforce  logical  consistency.  Visual  layout  balance,  spacing  and  precision  are  still 

relevant.  I dedicate  the  Elegance  chapter  to  this  topic,  but  it can  come  later.  Let’s  be honest 

and call out pixel grids as  necessary  but not sufficient for competent  IxD execution.  Intellectual 

coherence  before  beauty is our  mantra  here. 

A semantic  grid  design  goes  well  beyond  pixel  geometry.  It  contains  the  placement 
rules  for  primary  objects,  local  and  global  actions  and  attribute  blocks  of information  as 
well. 

The  micro-interactions  contained  in  menus,  toolbars,  palettes  and  filter  controls  are 
also expressions  of the grammar.  So is their position  on every screen.  The logical consistency 
enforced  by a  semantic  grid  makes  the  relationship  between  objects  and  actions  obvious 
for the  user  to  comprehend  when  they visually  scan  the  page.  For  example,  global  actions 
are  expected  to  reside  in the  page  header.  Local  actions  should  be located  within  the  page 
body visually  grouped  with  the  objects  they act  upon.  Having  a properly  designed  semantic 
grid is also  a significant  enabler  for elegant  and  legible  graphic  design,  when  we  get to that 
chapter. 

In contemporary  software  implementations,  the screen  layout is dynamic.  It must  adapt 
to changes  in window  size on computers  and to screen  orientation  on portable  devices.  While 
some  elements  such  as  header  and  footer  regions  may have a fixed  dimension  for legibility 

? 

VISUALIZATION 

69 

the  body  content  regions  are  specified  proportionately,  not  with  absolute  measurements. 
For  web  implementations,  this  is  referred  to  as  “responsive  HTML” ®. A  responsive  page 
works  well on both  desktop  and mobile  devices  because  the browser  keeps it aware  of screen 
size  and  orientation. 

The  dynamic  nature  of responsive  design  makes  it even  more  important  that  logical 
rules  are  enforced  for consistent  object-action  grouping.  Position  alone  may be insufficient 
to  completely  express  the  grammar  as  the  page  contents  reorganize  and  the  number  of 
columns  in the layout  is reduced.  Later  we  will  learn  about  the use  of color  to help reinforce 
a  regions  function.  That  too  will  come  in  the  Elegance  chapter.  For  now,  we  will  stick  to 
region geometry  alone. 

Grid-to-Grammar  Mapping 

Every  CM  grammar  can  have  multiple  visual  representations,  many  of  which  could  be 
effective.  It is also unfortunately  possible  to invent  a suboptimal  grid-to-grammar  mapping 
resulting  in false  affordances  and logical inconsistencies. 

In this  chapter,  each  additional  section  gives  you  a longer  piece  of rope  to  carry  in your 

toolbox.  Your  goal  is  to  tie  a  beautiful  bow  that  holds  the  whole  semantic  visual  system 

together,  not  to hang your  product  or your  career  with  it. 

The  concept  of grid-to-grammar  mapping  is applicable  to  every  screen  element.  The 

best  place to  start  applying  this  concept  is within  the  top and  left  side  screen  regions.  They 

play avery  prominent  role  in how users  identify navigation  and functional  behavior  in every 

software  artifact  that  utilizes  a digital  display. 

The ubiquitous  two-level  page navigation  scheme  can be used to introduce  the technique 

of grid-to-grammar  mapping.  In  this  simple  hierarchical  template,  shown  in  FIGURE  15, 
the  region  beneath  the  header  contains  the  primary  tabs  and  the  left  side  region  contains 
secondary  tabs  subordinate  to the primary  ones. 

70 

UX  MAGIC 

Top bar} 

Home 

Tab  2 

Tab  3 

Tab  4 

Side  panel 

Page  Content 

Figure  15:  Common  page  layout  for simple  websites  and  applications 

FIGURE  16, below,  schematically  illustrates  the  theoretical  placement  options  for objects 

and actions  within  this  template.  Either  actions  or  objects  could  be mapped  to the top-level 

UI tab  controls.  Then  the  other  grammar  element  can  logically  be deployed  to  organize  the 

secondary  navigation  in the side panel. 

Home 

Object  1 

Object  2 

Object  3 

Action  1 

Action  2 

Action  3 

Action  4 

Page  Content 

a 

Action  1 

Action  2 

Action  3 
\§ 

SJ 

Object  1 

Object  2 

Object  3 

Object  4 

Page  Content 

Figure  16:  Alternative  mappings  of the  conceptual  model 

VISUALIZATION 

: 

71 

In  practice  for  our  MatchDog  service,  with  a  bit  of  fake  content  inserted,  these 
alternatives  look  like  the wireframes  in FIGURE  17.  The  upper  layout  uses  objects  as  the top 
tab labels,  while  the lower  one  uses  actions. 

ee MatchDog 

Home 

Dogs 

Community 

About  MatchDog 

Header 

Messages@ 

UserName 

Adopt 

Meet  a  pet 

Donate  a  pet 

Learn 

Dog 

Volunteer 

Donate 

Adopt 

Schedule 

Share 

Learn 

Header 

Messages@®@ 

UserName 

Figure  17:  Objects  or  Actions  as  top-level  navigation 

Both  alternatives  are  equally  valid  semantic  visualizations  of  the  same  conceptual 

model  we  studied  in the Grammar  chapter. 

Which  of these  two  alternatives  is better?  The answer  lies in the most  common  utterance 

mumbled  in  the  UX  universe,  “It  depends...”  Product  managers  hate  this  answer.  So  do 

executives. 

‘Depends  on  whate”  is their  predictable  retort. 

Well,  fortunately we  can  go deeper with  UX Magic. We can  provide  a quantitative  answer. 
It’s  obviously  not  the  cognitive  load  calculation  because  that  should  be the  same  for  both 
alternative  visualizations.  We  have  already  played  that  card  in the  previous  chapter.  Step 
back a bit further  to the Audacity  chapter.  Remember  the  examples  depicting  a 100:1  screen 
compression  resulting  from  applied  conceptual  modeling?  Our  answer  lies  in figuring  out 
which  alternative  yields the fewest  screens. 

72 

UX  MAGIC 

Screen  count  is dependent  on  content  volume,  breadth  and  depth.  The  degree  to which 
the  object-attributes  themselves  behave  as  peers  or  are  hierarchically  structured  can 
require more  or fewer  levels  of navigation  in this  simple template. 

To  “do  the math”  you just quickly  sketch  out  both  options  with  placeholder  content  for 
all the object  attributes.  Paper  and pencil will be sufficient;  a white  board  will work,  too.  For 
a medium-sized  product,  this  should  not  take  more  than  a  few  hours.  These  won’t  be the 
final  screens,  and you  don’t  need  to show  them  outside  the UX team.  A rough  set  of sketches 
will identify which  mapping will yield fewer screens.  If you have  planned  for feature  growth 
(at least  one  release  ahead)  in your  conceptual  model,  you  can  safely  choose  between  your 
alternative  visualization  mappings  based  on  the  screen  count  you  will  forecast  with  your 

sketches. 

Please  avoid  a  hybrid  mashup  of actions  and  object  within  the  same  tab  level  in  this 
hierarchical  page  template.  Both  novices  and  experts  pressured  by competing  stakeholder 
interests  into  compromises  make  this  mistake  all  the  time.  A hybrid  mashup  of objects 

and  actions  results  in  conceptual  inconsistencies  and  less  predictable  navigation.  It  also 

generates  a significantly  higher total  screen  count  than  going in the homogeneous  top tab’s 

direction  due to the need  for redundant  information  display  it causes  across  pages. 

In this  section,  we  have  only examined  grammar  mapping within  one  UX architecture— 

the simple  hierarchy. 

ACM grammar  can  usually be expressed  in several  UX architectures.  I 

point this  out here because  when  hunting for the lowest  possible  screen  count—architecture 

matters.  You  should  consider  more  than  one.  An  explanation  of exactly  how  and  when  to 

compare  UX  architectures  will  come  later  in this  chapter. 

Semantic  Grid  Design  Principles 

There  are  five basic  principles  for IxD  semantic  grid definition.  Following  these  will  set  the 
foundation  for sustainable  screen  layouts. 

Ensure  each  screen  region has a specific  purpose. 
The hierarchy  of information  containment  goes  from  screen  top to bottom. 
Allocate  functionality  according  to the CM grammar. 

Set  the  loci  of control  for actions: 

- 

- 

Global  at the top (or perhaps  fixed  at the bottom  on  mobile). 
Local  actions  adjacent  to their  objects. 

Ensure  consistent  utilization  of the grid +  grammar  template  across  pages 

VISUALIZATION 

12 

If you  are  working  on  your  MatchDog  prototype  while  reading  the  book,  it is time  to start 
designing.  You  can  find  complete  exercise  instructions  for this  step  on  the  IDF  MatchDog 
project website’. 

Your  assignment  is to  define  at  least  three  uniquely  different  semantic  grids  that  can 
organize  the  anticipated  content  from  your  user  stories  and  effectively  visualize  your  CM 
grammar  definition.  The  semantic  grid  variations  need  to  be  logically  and  behaviorally 
different,  not three  different  layouts of the same  structural  concept. 

Your  prioritization  matrix  may  influence  some  of your  grid/grammar  choices,  but  that’s 
mostly applicable  in the following  exercise  step. 

Don’t  start  sketching  detailed  screens  until  you  have  read  to  the  end  of this  chapter. 
Additional  instructions  will follow  in another  sidebar. 

In  the  Elegance  chapter,  some  additional  principles  will  appear  and  a  few  of  these 

ones  will  be expanded  upon.  For  example,  in the  semantic  grid you  can  use  negative  space 

to  visually  separate  large  regions.  You  don’t  need  to  draw  lines  when  you  get to  the  high- 

fidelity mockups. 

Recipe  Step 2—Select  UX  Design  Patterns 

UX  designs  are  assembled  like  Lego.  Small  atomic  pieces  are  composed  into  medium-sized 

pieces  and then  assembled  into  complete  screens  and flows.  This  technical  process  has been 

compared  to chemistry  where  atoms  combine  to form molecules  then  further  bond  together 

to  compose  physical  materials  that  we  can  touch  and  manipulate*.  The  atomic  concept  is 

relevant  to both  the  experience  specification  and  the code  that  implements  it. 

The  Visualization  layer  of the  UX  Magic  framework  splits  into  five  pattern  levels  as 

illustrated  in FIGURE  18.  Each  level  has  earned  a dedicated  section  in this  chapter. 

Each  pattern  section  covers: 

Frequently  used  patterns. 

Mapping  each  pattern  to CM grammar. 

How  the levels  interoperate  to form  a complete  IxD  system. 

74 

UX  MAGIC 

Framework  layers 

J 
ooo 

Visualization 

Design  Pattern  levels 

/ 

UX Architecture 

/ y 

/ 

ive 
«xD Language 

4 

a 

ae 

\ 

‘\ 

‘ 

Components 

Grammar  & Grids 

Figure  18:  |xD  pattern  levels  inside  the  framework  visualization  layer 

The  Voltaire  quote  regarding  “defining  your  terms...”  introduced  in the Audacity  chapter 

applies  here  before  we  can  proceed.  Some  HCI  books  and  websites  use  the  term  “Pattern” 

only to refer  to the Archetype  (page/screen)  level.  That  is not  the case  in this book.  Reusable 

design  patterns  exist  at  all  five  levels  within  the  presentation  layer.  They  increase  in 

granularity  from bottom  to top. You  can  think of the bottom  Component  level  as  the  5-foot- 

high perspective  and the Architecture  level  as  the mountaintop  view  looking  downward. 

Let’s  start  from  the  bottom  of the  right  side  of  FiGuRE  18  and  work  our  way  up.  The 

Grammar-to-Grid  mapping  concept  is  the  gravity  that  holds  everything  in  its  place. 

Nothing more  needs  to be said  about  it now. 

The  catalog  of  available  Components  enumerates  the  primitive  GUI  building  blocks 
such  as  labels  and  buttons.  Most  often,  UI  components  hold  an  attribute  value  or  invoke 
an  action.  Widgets  are  an  assembly  of multiple  components.  They  support  sub-steps  or 
micro-interactions  within  a task  such  as  picking  a date  or  choosing  fonts  and  colors.  The 
heavy work of visualizing  the conceptual  model  happens  at the Archetype  level.  Archetypes 
present  screen  size patterns  (templates)  that visually organize  objects,  actions  and attribute 
content  into  recognizable  semantic  grids optimized  for specific  task types. 

The  UX  construction  of a  Calendar  Archetype  is  illustrated  in  FIGURE  19.  The  atomic 
elements  of labels  and  buttons  are  assembled  into a little  date  grid widget.  Adding  extra 
labels  and  buttons  to  change  the  month  enlarges  the  widget  to become  a date  picker.  The 
Archetype  level  is reached  when  the semantic  grid organizes  all the aspects  of appointment 
management. 

VISUALIZATION 

75 

Components 

Widget  (little) 

Widget (bigger) 

Calendar 
Archetype  Screen 

Buttons 

Labels 

Grid 

35  buttons 

42  labels 

a5 

Change  month 

Day/Week  views 

icons 

Add  button 

show  selection 

Search  box 

+  “Today”  button  ~>  Color coding 

Sma 

Tt  wits  se 

2 

3 

. 

5 

6 

1 

AP} 

s  - 

3 

.  && 8 

December  2008 

Sima 

1 

6 

7 

T 

2 

9 

Ww 

3 

t 

a 

F 

8 

-s 

6 

1 

1 

«82 

«13 

4 

1%  0  #17 

«1% 

«99 

«20 

: 
NNAZAZGN= 

Figure  19:  The  Ul  assembly  of a  Calendar  archetype  pattern 

The complete  archetype  contains  the expected  toolbar  for choosing  day, week and month 

views  as  well  as a filter  panel  (left  side)  to  manage  information  depth  and  breadth.  This 

calendar  archetype  screen  is universally  recognizable.  It can  be part of an  office  productivity 

suite  or  embedded  in  a  medical  system.  In  every  deployment,  it  will  immediately  be 

recognized.  Users  will  expect  its interaction  to be similar  to prior calendars  they have  used. 

If you  don’t  meet  this  expectation,  they will  immediately  encounter  learnability  issues. 

Component,  widget  and  archetype  patterns  serve  different  roles  in  visualizing  the 

conceptual  model  grammar.  The  majority  of atomic-level  components  represent  Attributes 

of  objects.  The  more  granular  widgets  and  archetypes  are  used  to  represent  the  parent 

objects  themselves. 

Control  Duality 

Only  a  small  number  of  UI  components  such  as  buttons,  links  and  menus  are  used  to 
communicate  actions.  However,  many  widgets  can  be  used  to  visualize  actions,  objects 
or  attributes.  The  menu  widget  is the  most  flexible  multi-use  widget.  When  placed  in the 
center  of the screen,  it typically  represents  a collection  of objects.  When  activated  through  a 
dropdown  behavior,  it usually contains  action  names.  A dual deployment  of the menu  widget 
within  the  same  screen  appears  in FIGURE  20  below.  It displays  the job-seeking  screen  from 
the LinkedIn  social  network  service.  The screen’s  central  region  displays jobs (objects)  using 
the card widget.  The pulldown  menu  widget contains  actions. 

16 

UX  MAGIC 

RMS 

Dwector,  recente Design  an 

[] 

RMS 

Are  these  jobs  right  tor  you?  | 

9  , 

4  ; 

Director,  UX  &  Technical 
Communications  -  San  Jose 
Wiwterat  Security 
o 

© ‘ 

Senior  Design  Research 
Manager 

Microsoft 

ga 

= 

UX  Principal/Lead/Manager 
OSI  Engineering,  inc 

. 

Director,  Product  Design  & User 
Experience 
Creat  Sesame 

Sr,  Manager  of  UX  Design  - 
Alexa 
Amazon 

Oe 

Ea 

Design  Director,  oT 
Watmart 
? 

o 

Design  Manager,  Consumer 
Products 
inatacart 
Q  & 
‘ 
> 

©  bo  ern se 
= 

Menu  of Jobs  (Objects) 

retwiue 
Daniel  Rosenberg 
UX  Professor,  Dew o 

Access  My  Premium 

ACCOUNT 

Settings  &  Privacy 

Premium  subscription  settings 

Language 

NEED  HELP? 

Open  Quick  rieip 

Menu of Actions 
related  to  profile 

Figure  20:  Screen  containing  both  an  Object  menu  and  an  Action  menu 

Because  the  visualizations  of these  two  menu  widgets  differ  in semantic  grid position 

and  style,  this  is totally  acceptable.  It does  not  increase  cognitive  load.  Users  recognize  the 

menu  of objects  pattern  as  distinct  from  the  menu  of actions  the  same  way  they  can  tell 

the  difference  between  cats  and  dogs.  If they looked  and  behaved  identically,  then  it would 

inflict  serious  damage  on  conceptual  model  cohesion. 

Combinatorics 

Both  widgets  and  archetypes  scale  in  their  complexity  through  combination  and  nesting 
within  each  other.  Larger  widgets  can  be  constructed  by combining  several  smaller  ones. 
For  example,  as  FIGURE  21  shows  below, a date  range  picker  can  be  constructed  out  of two 
individual  day pickers. 

VISUALIZATION 

77 

Widget  + Widget 

Select  a date  range 

x) 

December  *¥ 

2008 

Y¥ 

December  ¥ 

2008 

VY 

SMHT  WTF  s 
11:2°3'4/86'8 

Pers;  47616 
2) 8) 910) 11/12/18)  ym  (618 ).8 110) 11  12) 18 
1445  16  17  18  19  20 
15  16  17  18  19  20 
21  22 

21  22 

14 

S  MTWMTF S 

Select  Today 

Select  Today 

LLL 

LLL LED SOTA  ELA  IDE L IRA LAE AEN MALLS  DEL ELA SEN LOLA SLAIN  NA DORE LENG  LAL ALG IS ALLISON LE 

Figure  21:  Date  range  widget  assembled  from  two  individual  day pickers 

The  example  shown  above  is just  one  possible  date  range  picker  widget  design.  If the 

most  frequent  use  case  is that the begin  and end  dates  are  close,  a single  grid with  a colored 

range  visualization  works  well,  as  shown  in FIGURE  22. 

Select  a  date  range 

© 

Figure  22:  Day  range  widget  using  color  span  to  visualize  begin  and  end  date 

In the  smaller  widget  implementation,  the  Attribute  values  for begin  and  end  day are 
visualized  with  the  contiguous  background  color  spanning a range  of cells.  This  design 
would  require  additional  micro-interactions  beyond the  FiGurE  21  example.  Additional  logic 
is needed  to  accept  two  clicks  and  infer  the  range  between  them  and  to allow  a drag-select 
interaction  from  one  cell position to another.  The design in FIGURE  22 would  not work as well 
for sight-impaired  users. 

78 

UX  MAGIC 

These  two  widget  IxD  alternatives  are  functionally  equivalent  AND  visualize  the  same 
grammar.  They differ  in  only  two  ways—the  amount  of  screen  space  required  and  the 
micro-interactions  that  are  available  to enter  attribute  values. 

Permutations 
There  are  an  infinite  number  of permutations  in  the  way  components  and  widgets  can  be 
assembled  into  archetypes.  However,  for the  sake  of usability  a few  simple  HCI  guidelines 
can  help: 

Use  the fewest  sets  of component,  widget  and  archetype  patterns  possible. 

Use  archetypes  consistently  to represent  either  objects  or attributes. 

Use distinctly  different  visualizations  when  the same  widget  type is used  to present 
objects  versus  actions  versus  attributes. 

This  last  point  merits  deeper  inspection.  What  are  the  dimensions  of  “distinctly 

different”? 

There  are  at least  three  different  dimensions: 

1.  Placement  in the  semantic  grid (e.g., toolbar  versus  canvas) 

2.  Visual  design  (e.g.,  style,  fonts,  color,  layout) 

3.  Micro-interactions  (for selection,  hover,  cursors,  etc.) 

If  these  within-product  pattern  instances  are  not  sufficiently  differentiated  in 
appearance  and behavior,  confusion  will  result  and  cognitive  complexity  will  grow,  leading 
to user  errors  and frustration. 

Users’  Expectations 

Unless  they have  never  used a digital  device,  every  target  user  segment  comes  with  prior 
expectations  regarding  most  GUI  design  patterns.  Their  expectations  come  from  their  day- 
to-day  consumer  and  professional  technology  usage.  They  are  heavily  influenced  by the 
most  popular web  and mobile  solutions.  Users  leverage both  memory  recall  and  recognition 
to  infer  what  types  of objects  and  actions  each  pattern  holds  and  how  to  manipulate  that 
pattern  to achieve  their  goals. 

VISUALIZATION 

79 

From  a practical  perspective,  the selection  of UI components  is primarily  driven  by the software  toolkit  (code 
library)  selected  for implementation.  GUI  toolkits  today  continue  to  be  based  on  traditional  elements  such 
as  buttons,  menus  and  dialog  boxes  with  behaviors  embedded  to  respond  to touch  input  or  mouse  cursor 
micro-interactions.  Each  toolkit  comes  with  a default  style theme  (graphic design),  but usually you  can  create 
a  custom  theme  if desired.  It is also  possible  to  create  custom  components  when  the  standard  ones  don't 
support  a domain-specific  requirement.  There  is a  large cottage  industry  of open-source  UI component  and 
widget vendors  for the  most  popular  UI toolkits. 

Desktop  operating  systems  such  as  Apple  OSX  and  MS  Windows  have  accompanying  UI  style  guides  that 
facilitate  the  selection  of  components  from  their  standard  library.  Their  focus  is on  platform  experience 
consistency.  The  mobile  iOS  and  Android  platforms  provide  UI  style  guides  as  well.  Software  toolkits  also 
exist for HTML  interface  construction.  Popular  examples  at this time  include  the  Material  design  from  Google 
and  Bootstrap,  originally  from  Twitter.  Moreover,  many  corporations  have  created  their  own  UI toolkits  and 
style guides  in order  to deliver  a branded  experience  as  part of their corporate  identity.  Often  these  corporate 
efforts  are  extensions  of the  open-source  toolkits  such  as  Angular  Material  (from  Google)  and  React  (from 
Facebook).  Front-end  coding  is a specialty  skill, and  there  is no  need  to reinvent  the wheel,  particularly  when 
GUI  components  and  their  behaviors  have  not  changed  significantly  since  their  invention. 

You  can  deconstruct  Ul style guide content  to fit the five design  pattern  levels  defined  in this chapter.  Industry 
style  guides  are  the  focus  of the  Myth  chapter.  The  title  chosen  for that  chapter  obviously  hints  at  my  point 
of view  with  regard  to  their  utility  and  coherence.  Still,  they  are  part  of the  overall  UX  ecosystem,  and  it is 
necessary  to  identify  how they fit into  conceptual  model-based  IxD practice. 

Practice  Top-Down  or  Bottom-Up? 

Selecting  patterns  to  visualize  product  content  and  functionality  is  a  complex  design 

activity.  But where  exactly in the five pattern  layers should  you start? Once  again,  the answer 

is “It depends...”  If you  are  envisioning a totally  new  service,  starting  at the  archetype  level 

feels  natural  because  this  is  the  granularity  that  most  initial  sketches  are  at.  From  this 
middle  level, you can  concurrently  expand  to the levels  above  and below.  During  the making 
of updates  to  an  existing  product,  the  component  and  widget  level  are  where  most  of the 
activity  takes  place because  introducing  a new  archetype  does  not  happen  often  in a mature 

product. 

No  matter  where  you  choose  to  start,  the  process  is iterative.  Expect  to  try alternative 
selections  and make pattern  substitutions  as you progress  through the ideation  and execution 
stages  of the product  development  lifecycle. 

Educate  Bottom-Up 
For  educational  purposes,  a bottom-up  traversal  (approach)  is most  logical  to  climb  to the 
mountain  (architecture)  summit.  The  dependency  of each  pattern  level  on  the  ones  below 
it suggests  this  vector  for maximum  educational  clarity.  As we  climb  through  each  pattern 
level  of increasing  granularity,  we  will examine  its potential  contribution  to visualizing  the 
conceptual  model. 

80 

UX  MAGIC 

Grids  and  grammar  were  our  equivalent  of the  pre-climb  equipment  check.  Basecamp 
is where  the component  level  resides.  UI components  are  the most  fine-grained  atoms  from 
which  all higher-level  patterns  are  synthesized. 

Components 

UX Architecture 

Ss 

IxD Language 

une 

+ 

Widgets 
1) 

Components 

Only a small set of components  is used in GUI construction.  Their behavior  across  the various 
platforms  and  UI  toolkits  is relatively  consistent.  Their  theme  (style)  is usually  branded  by 
the  platform  provider.  UI  components  are  utilized  to  represent  either  an  attribute  value  or 

an  action  name.  On their  own,  most  components  are  too  small  to represent  an  object. 

TABLE  14  lists  the  common  UI  components  and  their  potential  mapping  to  visualize 

Attributes,  Objects  or  Actions.  Practicing  designers  and  most  digital  natives  should 

recognize  them  by name.  In the table,  the big X indicates  the best  fit for control  to grammar 

mapping  in  theory.  In  practice,  this  primary  mapping  will  usually  be  the  most  frequently 

used  one  which  informs  the  user’s  transfer  of training  expectation.  Secondary  mappings 

(small  x) can  work  but  are  not  recognized  as  quickly.  They  occur  less  frequently  across  the 

products  and  services  which  the broadest  population  of users  are  routinely  exposed  to. 

The micro-interactions  of each  control  type are  covered  in many UX books, websites  and 
UI style guides.  I have  elected  not  to repeat  what  should  be common  knowledge  for readers. 
If necessary,  it is easy  to find  explanations  of these  elsewhere. 

TABLE  14  is  not  perfect.  It  errs  on  the  side  of  generality.  My  goal  in  presenting  the 
grammar-mapping  possibilities  in this comparative  format  is to provide an  easily digestible 
overview.  You  can  also  infer  from  this  table  how  every  little  detailed  decision  you  make 

supports  or  negates  conceptual  model  visualization.  Feel  free  to  make  your  own  version 
of this  table  and  its  siblings  in the  following  sections  for widgets  and  archetypes.  Just  be 

sure  you  and  your  team  members  apply  it consistently.  In practice,  the  allowable  mapping 

VISUALIZATION 

81 

d 
: 

7 
{ 

indicated  in this  table  will  probably  be reduced  to  enforce  consistency  more  rigidly within 
a  specific  product.  It will  not  contain  as  many  allowable  secondary  mappings  as  I have 
included  for the purpose  of instruction  only. 

Name 

abet 

Radio  button 

wt 
pistind 

Attribute  Action  Object 

Logic/Behavior 

ied nella The  name  attribute  of anything,  in  hypertext  a  navigate 

action 

Selection  of on  state  within  a set of many  attributes 

Toggle  button 

ae ao aed On/off state  for only one  attribute 

org epee [rina One of many states  of given attribute 

a  ae A collection  of attribute  values 

pa  es 
a 
oan 
Sosa 

x 

A collection  of  attribute  values  with  the  action  to  add  a 
new  attribute  in place 

Point-and-click  way  to  choose  the  numeric  value  of  an 
attribute 

Click  to execute  action  it represents 

Hypertext  link 

Special  case  of button  with  only action  to be view/navigate 

Mostly for actions,  some  can  show  visual  state 

is 

Type  a  value  which  represents  an  attribute  (typically  one 
of many)  for a parent  object 

camer Mostly for annotation  which  is an  attribute 

ae 

7S  ee 

~< 

x 

t 

Used  for granular  unit of division  for functionality 

A vertically  arranged  sequence  of text  labels  where  one  or 
more  items  is selectable 

Legend:  X (Primary)  x  (Secondary) 

Table  14:  GU!  component  grammar  mapping 

Labels,  buttons,  links  and  icons  are  the  components  used  most  frequently  to  express 
actions.  A menu  is a widget  assembled  from  multiple  buttons,  so  it is not  included  at  this 
pattern  level.  Most  components  were  created  to  hold  attribute  values—for  example,  the 
Value  slider  found  on  most  mobile  devices’  scales  along  a numeric  range  in response  to  a 
slide  gesture. 

82 

UX  MAGIC 

Chameleon  Controls 
Components  used  to  switch  between  screens  or  sub-panels  are  chameleons.  Conceptually, 
they adopt  the grammar  dimension  of the content  they hold.  The Tab  control  demonstrates 
this  flexibility.  It can  be used  to  represent  collections  of attribute  categories  or  collections 
of objects.  FIGURE  23  below  shows  three  different  semantic  deployments  of the Tab  control. 
In the PowerPoint  panel on the left side, it represents  two  levels  of attribute  categories.  In the 
Chrome  browser  and Excel  spreadsheet  on  the right,  it represents  objects. 

Format  Shape 

©  e00[ meme  fa (1)  Linkedin 

=x  | (J  (1)  Facebook 

x  | G]  RMexperts- 

x  | [Bj] ComcestGu 

x) 

+ 

i 

Text  Options 

€ 

Cs 

=hittps://mail.googie.com/mail/u/0/?shwae 

t#inhox 

e**  BoB  @  i 

Browser  Tabs  organize  Objects  (Services) 

22 

Ul  Component 

Ul  Widget 

Streets 

+ 

En  fl] 

et  ee  + 

100% 

1 

Gradient  fit 

Picture  or  texture  fii 
Pattern tit 
Stkle  background  fill 

¥  Line 

Ono line 

Sotid  tine 

Gradient  line 

2 levels  of Tabs 
organize  Attributes 

Figure  23:  Tabs  representing  Attributes  categories  (left)  and  Objects  (right) 

Tabs were  originally designed to organize attributes  in the first version  of the QuattroPro 

for  Windows  spreadsheet  from  the  Borland  Inc.  in  1988°%.  Its  usage  in  spreadsheets  to 

represent  a  stack  of pages  came a year  later.  A  decade  later,  Tabs  became  a  popular  way 
to  organize  web  pages.  Users  can  distinguish  between  these  three  cases  because  they  are 
distinctly  different  in  graphic  design  and  context  of  use.  Like  the  prior  example  in  FIGURE 
20  for  different  deployments  of the  menu  widget,  these  alternative  mappings  of the  same 
control  cause  no  increase  in cognitive  load. 

What  Does  Wrong  Look  Like? 

Today,  most  of us  are  living with  a systemic  grammar-mapping  and  visualization  blunder 
induced  by professionals,  not  amateurs.  Iam  referring to the invention  of Flat  design.  In iOS, 
action  labels  can  have  the same  visual  appearance  as  data  (attribute)  values.  This  confusion 
is  particularly  prominent  because  the  field  control  does  not  have  a  bounding  outline  or 
background.  Also,  a frameless  action  button  relies  solely  on  text  color  to  distinguish  itself 
from attribute  values  in the data. Only grid position can be used to infer the control type and 
meaning.  This  is not  good.  I won’t waste  your time  or precious  book pages  with  the full rant. 
Jakob  Nielsen  and other  experts  have  already flogged this horse  to death”.  Ina drive toward 

VISUALIZATION 

83 

minimalism,  dozens  of human  factors  engineering  principles  were  violated  in Flat  design. 
In fact,  many  of these  default  control  designs  must  be overridden  in medical  product  code 
because  they cause  safety  issues.  Grammar  visualization  errors  in simple  controls  can  kill 
people!  Literally. 
A common  example  in the  early  days  of GUI  implementation  was  using  a 
droplist control  to simulate  a menu.  Users  expect  to choose values  (attributes)  in this control, 
not  invoke  actions.  Imagine  what  damage  similar  mistakes  that  scale  up at the widget  and 
archetype  level  can  do. 

Widgets 

UX Architecture 

Se 

IxD Language 

Widgets 

t 

Components 

UI Widgets  scale  from  small  and simple to large domain-specific  designs.  Some  of the bigger 

ones  are  as  complex  as  a single  screen  application. 

FIGURE  24  illustrates  the  range  in scale  that  can  be found  within  a single  system.  Both 

come  from  the  cancer  treatment  system  screens  we  have  seen  before.  The  left-side  image 

shows  the  medication-tracking  widget  embedded  into  the  patient  calendar.  It is designed 

for  both  web  and  mobile  usage  to  collect  attribute  values.  Note  that  its  micro-interaction 

assumes  one  value  for  all  medications  assigned  to  the  same  time  slot.  Typically,  a patient 

takes  them  all  together.  It  also  has  a  mode  to  enter  values  (taken,  late  and  not  taken) 

individually  for each  medication. 

84 

UX  MAGIC 

Expand/Collapse  and  reorganize  each  block 

24 

9 

26 

29 

30 

1 

31 

8 

2 

7 

fy 

yy 

- 

yy  - 

“s  - 

“ps 

» 

1am 

1098 20" | me Gare IV Flat 

: 

Click  to  open 

@  Chemotherapy 

+ 

* 

oe 

~P 

oo 

* 

rooee,  am 

Home Care FV Flush 

.  of  Yee  (alt 6 meds) 
@  Took 

tate  (ol  6 meade) 

%  No.  not taken  (all 5 meds) 

Aecord 

meds 

indtivichsaity 

. 

; 

%* 

Toxins 

. 

Upcoming  medications 

. 

+ 

7 

Small  widget—Medication  trackerin 
patient  portal  calendar 

Large  widget—Cancer  treatment  flowsheet 
provides  overview  for doctor 

Figure  24:  Custom  widgets  from  the  same  system  (patient  left,  doctor  right) 

On the right side, the large flowsheet  widget  for the  oncologists  is shown.  This  widget  is 

embedded  in one  of the patient’s  medical  history  screens.  It visualizes  a day-by-day  history 

and  forward-looking  plan  for  radiation  and  chemo  treatment.  The  historical  side  includes 

the  patient’s  vital  signs  and  medications.  This  widget  can  be personalized  per  user  because 

doctors  and nurses  will not  focus  on  the  identical  information  subset. 

Widget  Grammar  Mapping 

Widgets  have  a  broad  range  of potential  grammar  mappings.  TABLE  15  lists  the  standard 

widgets  available  in most  GUI  toolkits.  This  is not  an  exhaustive  list.  New  inventions  occur 
periodically.  Open-source  libraries  exist  for  the  popular  toolkits  for  both  general  and 
domain-specific  widgets.  The primary  and secondary  grammar  mappings  are  suggested  for 
each  widget  in  the  table.  Like  the  table  for  component  mappings,  you  don’t  need  to  treat 
this  as law.  The point is to be mindful  in choosing  the widget you  deploy consistently  from  a 
semantic  perspective  across  all your  screens. 

VISUALIZATION 

85 

Name 

Attribute 

Action 

Object 

Logic/Behavior 

Mem  és 

Mostly  for  actions  but  sometimes  shows  the  change  of 
an  attribute  state 

x< 

Table  itself or each  row  can  be an  object 

Master-detail 

X 

: 

Filter  panel 

xX 

Shutter  control 

X 

‘ 

X 

xX 

Property  sheet 

Leader  board 

Charts/Graphs 

Represents  a  hierarchy  of  Objects  or  their  attribute 
categories 

Combination  of  tree  and  table,  to  show  and  set 
attributes 

Combination  of  list  of  objects  and  its  attributes  or 
Attributes  and  sub-attributes 

Logically  represents  an  object,  fields  and  controls  inside 
are  attributes 

Expanding  (Detail)/Collapsing  (Summary)  element  used 
for a series  of object. 

Conversation  is an  object  as  are  the  people  you  have  it 
with 

Time-synchronized 
content  (newest  on  top) 

list  of  conversations 

or  other 

Uses  the  action  of turning  on/off  specific  attributes  to 
filter data 

Two  list  boxes  side  by side  that  allow  the  selection  of 
objects 

Visual  palette  for colors,  fonts,  shadow  and  other  visual 
attributes 

Context  may  be one  object,  purposes  is to set  attributes 
and  commit  on  final  action 

Container  of attributes  of given  object type 

Gamification  list  of object  (people  or  avatars)  sorted  in 
top-to-worst  order 

Data  visualization.  Used  to  show  attributes  regardless 
of how  dynamic  they are 

Legend:  X (Primary)  x (Secondary) 

Table  15:  GUI  Widget  grammar  mapping 

Widgets  often  interact  with  each  other  in the same  screen.  When  a list control  is used  to 
select  the contents  displayed  in a form  or table widget,  this  is referred  to as  a “master-detail 
relationship.”  You  will  undoubtedly  recognize  this  pattern  in the  email  system  you  use.  An 
example  of it is shown  in  FIGURE  25  below.  On  your  phone,  the  master-detail  relationship 
will be split over  two  screens. 

86 

UX  MAGIC 

Master Panel ~ 

“Sort by Date. » 

Liam  Friediand 
Re:  Article  2 

@) 

5:21  PM 

Liam  Friedland 

Re:  Article  2 

To: 

3 

€ 

‘9 

Detail  Panel 

*  Cliff  Brotherton 
Mail  Delivery 
Gan  Lun  Cheek  Sie Sacng  hi 
edule 
anc  it 

delivery 

r 

4:37  PM 
6 
be 

tormorr 

OMA 
UPS  My Choice 
UPS  Update:  Package  Scheduled on, 
UPS  My  Cho ice®  | A  sign 

2 

required  for 

package  delivery  Hi  Dar 

Nicole  Sharratt 
Office  address  and  hotel  address 

5AM 

el 
Sharratt 

ell 

them 

it’ 

obese 

with  FICO  Doubletree by Hilt 

Danielle  Epstein  (danepste)  )2.54.15 
8.2  5 
Expert  Speaker  Series  @ Cisco 
Hi  Dan,  The  Goors  will  open 
about  30 minutes  before the  ta 

©  Kimberly  Khovananth 

12/29/18 

ene from  Hawthorne  Gallery... 

Dan,  So  nice  to  meet  you 

and  your 

oly  wife, 

We  appreciate  your  supp 

a 

See  More  from  Dante  Rosenberg 

- 
Best regards,  -Liam 

Grove ts ho Gilterence | 
in theory, 
there is. 
in 

Sanve  cul  pooaiion, 

- 

Found  in  Sent  - Gmail  Personal  Mailbox 

Dan  Rosenberg 
Re:  Article  2 

To:  Liam  Friediand 

|  | 

521  PM  @ 

| 

H 
| 

. 

) 

4 

: 

4  ; 

) 
;  ©  ) 
) 

| 

: 

Cand  ma  «  dent  whan  tle  paaces  |  ant  thin  wen  nead  ae  furthne  dleneslinn  An the  standing 

Figure  25:  Master-Detail  layout  in email  systems 

The  list  displays  a summary  of available  objects  (messages)  and  highlights  the  selected 

one.  The  synchronized  set  of forms  on  the  right side  display  the  selected  objects’  attributes 

(thread  content).  In  the  full  email  experience,  there  is  an  additional  panel  on  the  far  left 

presenting a list  of folders  (parent  object)  for  organizing  topical  collections  of messages. 

With  the  folders  panel  displayed,  this  layout  becomes  a master-master-detail  relationship. 

The  master-detail  widget  combination  is  very  popular  in  enterprise  and  medical 

applications. 

Cards  are  another  popular widget  for visualizing  objects.  An  example  appears  in FIGURE 
26 below.  The card header  region  displays  the object type (Contacts).  A single card  represents 
an  instance  of  that  object  and  can  carry  local  actions.  Each  individual  card  displays 
summary  attributes  when  collapsed  and  additional  detailed  attributes  on  expansion.  This 
widget was  popularized  in the Android  UX but has  made  its way  into  other  platforms. 

VISUALIZATION 

87 

List  of objects 

Many  attributes  inside  card 

Contacts 

- 

a 

Cory 

ew 

-  + 

mn 

Cafe  Badilico 
eeeee  45 

(413)  H 

K 

n 

| 

$+  talian,  Cafe 

|  oe g" well  a 

Hall  plates,  s  siad| 

Tonight's  availab/  3 

ee) 

530PM 

730 

ooiniiceien 

teva 

Utinsie 

Elizabeth  Park 

7 

et 

oer enone 

Local  action 

Figure  26:  Card  widget  provided  in  Material  Design  from  Google 

Expand  to  see  details 

You  will  find  the  property  sheet  widget  (FiGURE  27)  in  applications  ranging  from 

enterprise  planning  systems  to  creative  suites  for  artists.  It  is  a muscled-up  version  of 

the  form  widget  that  usually  incorporates  a tab  control  for  organization  as  the  number  of 

attribute  categories  increases.  It may  appear  as  an  embedded  panel  within  a  screen  or  be 

displayed  in a  popup  dialog  box.  It is assembled  from  many  components.  Each  component 

within  its  borders  sets  attribute  values.  The  parent  object  to  which  these  attributes  apply 

must  be selected  somewhere  else  in the  screen.  The  object  could  be represented  in a list ora 

table  or  as  a geometric  shape  in a canvas  screen  region.  We  will  see  all these  combinations 

later when  we  study archetype  patterns. 

88 

UX  MAGIC 

Properties 

Related 

Docs 

Notes 

Format  Picture 

° 

Product  Name 

TIBC  ActiveMatrix  Busines: 

i 

s Works  Soft 

Version 

5.11.0 

Description 

Enter 

7 

Status 

Draft 

impact 

Replaces  Current  Version 

Media 

Electronic 

_) 

Most  Current  Version 

Visible  in  Download  Site 

Uses  install  Manager 

A 
tay 
4 

5 

>  @  & 

& 

oa 

©  Reflection 

al 

Presets 

oO (2)  ; 

4 

Fiow 

& 

Transparency 

—)qamssneecmme 

wn 
& 

i 
} 

; 
. 

Size 

Blur 

Weaante  surest 

een  ae 

¥  Glow 

Presets 

Color 

aes 

ea. 

Part  #  569205787290 

[jy 

rf 

5 
: 

= 

[  i 

as 
: 

ECN  #  688-999-77 

Platforms  Supported 

Linux  32 
Linus  64 
Windows  32 

Windows  64 

Transparency 

(~jxsusmsmeses 

5 

Linux  32 
Linus  64 
Windows  32 

Windows  64 

Linux  32 
Linus  64 
Windows  32 

Windows  64 

»  Soft  Edges 
»  3-D  Format 
»  3-D  Rotation 

»  Artistic  Effects 

Software  Engineering 

Presentation  Graphics 

Figure  27:  Property  sheet  Widget  examples 

When  more  than  one  object  is selected  at a time,  a well-designed  property  sheet  widget 

exhibits  a  variety  of  clever  micro-interactions.  Best  practice  behavior  will  reduce  the 

attributes  available  to the common  subset  to facilitate  efficient  bulk value  changes.  Another 

micro-interaction  is that when  there  is variation  in the initial  attribute  values  across  the set 

of selected  objects  the control  for that value  remains  available  but displays  anon-committal 
indicator.  Both  of these  micro-interactions  increase  the  productivity  of  editing  complex 
models,  business  graphics  or  enterprise  data  sets. 

Another  common  widget,  the  filter  panel,  uses  attribute  category  labels  to  control  the 
collection  of objects  presented  in the  main  screen  region.  An  example  is shown  in  FIGURE 
28.  The filter  panel is popular  in eCommerce  services  and  other  applications  that  use  search 
technology  to isolate  a subset  of objects  within  a huge collection. 

VISUALIZATION 

89 

Featured  Deale 

~ 

Location 

Radius 

ZIP  code 

25  Miles 

; 

95120 

Delivery  to Your  Door  & JS 

Include  vehicles  that  can  be  delivered 

to  you 

>» 

Price 

Objects  fill the 
right side  of the 
layout 

Filter  panel  uses 
attribute 
categories  to 
reduce  search 
results 

Condition  (1  selected) 

Similar  vebict 

(J  New 

Used 

Your  Search  Re 

Figure  28:  Shopping  filter  panel  widget 

Mashing  up  an  attribute  filter  panel,  catalog  object  menu  and  search  box  in  the  same 

screen  will  be  interpreted  by users  as  the  Shopping  Archetype  page.  That  is why  I did  not 

show  the  whole  screen  in  FIGURE  28.  It is just  the  movie  trailer  for  the  archetype.  We  will 

move  up  to  the  archetype  pattern  level  in just  a moment.  First,  there  is a short  detour  we 

need to take  to complete  our  journey through Widget World. 

Non-Grammar  Widgets 

You hopefully recall  that non-transactional  actions  are  excluded  from the conceptual  model. 

There  is similarly  a group  of widgets  that  are  not  relevant  to CM grammar.  These  are  neutral 

container  widgets.  They  hold  UI  controls  which  visualize  grammar,  but  the  widget  itself 

makes  no  semantic  contribution  to the conceptual  model. 

The neutral  GUI  container  widgets  are  these: 

- 

- 

- 

Title  bars 

Toolbars 

Dialog boxes 

Popup  toasts  (status  messages,  errors  and warnings) 

Status  bars  (single text  line  at the bottom  of a screen) 

90 

UX  MAGIC 

Consider  them  supporting  actors  in the  experience  narrative.  They  don’t  merit  deeper 
analysis  or  inclusion  in  TABLE  15.  Unlike  the  Oscars,  there  are  no  awards  for  supporting 
widgets  in IxD. 

Archetypes 

UX Architecture 

t 
ixD Language 

+t 

Archetypes 

t 

t 

UI  screen  archetypes,  like  people,  have  unique  personalities.  An  assessment  of their  traits 

through visual  inspection  leads  users  to categorize  a screen  as  an  application,  a creative  tool, 

a business  product,  a media  service  or  a game. 

Screen  archetypes  leverage  human  perception  to: 

1. 

Categorize  their  purpose  (e.g., photo editor  versus  shopping  site). 

2.  Anticipate  the location  of content  in the semantic  grid. 

3.  Infer  the language  of interaction  (e.g.,  objects  and  actions  available). 

4.  Infer  input modalities  (e.g., touch,  keyboard,  mouse). 

5.  Infer  output  modalities  (e.g., pixels,  sound,  video). 

The  perceptual  skills  described  above  exercise  the  human  brain  in the  same  way  that 
we  recognize  a  dog breed  we  have  never  seen  before  as  a member  of the  canine  species. 
We  use  those  same  associative  memory  skills  to  recognize  (or  infer)  the  behavior  of  a 
spreadsheet,  drawing  program,  shopping  site  or  email  system.  Every  time  we  encounter 
a new  digital  application,  regardless  of context  or  function,  we  scan  the  screen  to  deduce 
these  personality  characteristics  and to determine  how we  will  communicate  with  it. 

When  screen  archetypes  are  constructed  in a non-conforming  fashion,  confusion  and 
problems  with  learnability  and usability  emerge.  The transfer  of training benefit  from prior 

VISUALIZATION 

o1 

experience  is not  only  lost;  it is also  contradicted.  The  pattern  identified  does  not  match 
our  expectations  for its behavior  and  purpose.  When  our  expectations  are  not  met,  we  feel 
disappointed.  How  often  have  you  felt disappointed  with  the initial  use  of software  you just 
installed?  Pretty frequently  I expect. 

TABLE  16  contains  a  non-exhaustive  list  of  UI  archetypes  and  their  main  behavior. 
Transactional  archetypes  consist  of  objects,  actions  and  attributes  (content).  Non- 
transactional  archetypes  like  a read-only  Report  screen  won’t  have  any  actions  other  than 

_  Navigational  links,  filters  and search  controls. 

Name 

Attribute 

Action 

Object 

Logic/Behavior 

Menu  page 

3 

x 

For object  usage can  have implicit  or  explicit  selection  to 
display  actions,  mostly  a list 

eCommerce  “Shopping  Cart”  to  pay  and  ship.  As seen  in 
tax  preparation  apps. 

Select  item  to object to open/run 

Organized  content  over  time,  mostly  attributes  of people, 
people  are  the object 

x 

Perec  ahivas 

Workspace 

Peres  5  deta 

heard 

pasnnoar 

Swim  lane 

x 

x 

x 

X 

x 

x 

x 

a  ee 

Objects in canvas, (could  be simple  box or full  engineering 
CAD  drawing) 
es 

Synchronized  child  windows,  Combines  editors,  prop 
sheet  and  toolbars 

hi 

: 

: 

: 

Commonly  used 
hierarchy  on  left, props  on  right 

in  system  administration. 

Object 

Frames  represent  objects,  content  inside  are  attributes, 
filters  in panels  or toolbars 

A  vertical  layout  where  each  column  has  a  unique 
meaning  for  the  content  in it 

Calendar 

pee 

me 

Representation  of time  in  a  grid  or  linear  layout  (top  to 
bottom  or  left to  right) 

Legend:  X (Primary)  x  (Secondary) 

Table  16:  Grammar  mapping  for GUI  archetypes 

Fitness  to Purpose 
Choosing  a suitable  archetype  depends  on  many parameters.  They include  these: 

92 

UX  MAGIC 

Effectiveness  in expressing  your  grammar  elements 

Software  domain 

Data  volume 

Task flow 

User  population’s  prior knowledge 

Interoperability  with  other  archetypes  within  the product  family 

Consistency  with  popular  reference  product  experiences 

All  the  archetypes  listed  in  TABLE  16  can  visualize  a  single  parent  object  or  a  group  of 

objects.  Most  of them  can  be  configured  through  scrolling  and  other  view  management 

interactions  to  handle  large  data  sets.  Global  search  and  local  filtering  behavior  are  also 

applicable  to most  of them. 

Archetypes  are  assembled  by fitting components  and widgets  into  a predefined  semantic 

grid.  How  each  archetype  conforms  to  user  expectations  is complex.  There  are  no  official 

archetype  standards.  Most  of  the  time,  users’  expectations  are  based  on  the  reference 

products  they use  daily—for  example,  Google  for  search,  Facebook  for  social,  MS  Word  for 

authoring  documents. 

From  these  reference  products  and  a  few  snippets  of industry  style  guide  content,  we 

can  infer  for each  archetype  pattern: 

The  expected  semantic  grid. 

The most  frequent  placement  for global  actions  in that  grid. 

Popular  component  types. 

Placement  rules  for local  and global actions. 

The widgets  most  frequently  deployed  to visualize  objects. 

The widgets  most  frequently  deployed  to manipulate  attributes. 
Anticipated  logical relationships  (e.g., master-detail  relationships). 

It is hard  to  capture  the  dynamic  nature  of these  archetype  characteristics  in  a book. 
I will  do  my  best  through  detailed  annotation  of  the  screen  samples  and  the  written 
explanations  that  follow.  Also,  I encourage  you  to hunt  for multiple  examples  of each  and 
catalog their behaviors  and variations.  You can  do this  as  a general  exercise  and also within 

VISUALIZATION 

93 

the specific  software  domain  you  are  targeting. 

The Archetype  Deconstruction  Process 

The complexity  and variety of IxD  archetypes  make  it a challenge  to explain  them  in person 
and even  more  so  in a book.  I am  going to leverage your  UX professional  expertise  in the way 
I present  this  information.  Building  up  each  archetype  from  scratch  would  add  500  more 
pages  and be tedious  to follow.  The most  efficient  way to traverse  this topic is to deconstruct 
reference  examples. 

The  process  of  archetype  deconstruction  I will  follow  to  clarify  the  differences  and 

appropriate  usages  is to: 

1.  Reverse-engineer  the  semantic  grid; 

2.  Identify  the widgets  used  in the grid; 

3.  Specify  the inter-widget  and  logical  relationships;  and 

4.  Locate  the global  and  local  actions  in the semantic  grid. 

This  is also  the  order  you  can  follow  to  build  an  archetype  from  scratch  if you  are  ever 

called  upon  to  do  so.  Just  substitute  the  word  “create”  for  “reverse-engineer”  in the  first 

step. 

What’s  more,  you can  use  this  deconstruction  approach  as  a heuristic  method  of usability 

analysis.  When  you  do a usability  inspection,  you  can  focus  on  the  inconsistencies  and 

mismatches  in archetype  selection,  its construction  and  in the  grammar-to-grid  mapping 

errors.  Both  for design  and evaluation,  pay attention  to all the screens  contained  in a service 
or  product.  Consistency  both  within  and  between  screens  is extremely  important.  You  can’t 
really  design  or  evaluate  one  screen  at  a  time.  Even  a  small  product  will  utilize  more  than 

one  archetype. 

In the upcoming Design Languages  section,  we  will look at how the whole  system  comes 

together.  To start,  we  first  need  to review  the  13 standard  IxD  archetypes  in isolation. 

My Grid Annotation  Convention 
Let  me  give  you  a  quick  explanation  of my  grid  annotation  technique  before  bombarding 
you with  sample  screens.  The way humans  perceive  geometric  boundaries  in a UX can  have 
either  a hard  or  a soft  definition. 

94 

UX  MAGIC 

Legend: 

Hard  grid line 

Soft gridline  ------------- 

A solid  line  will  denote  a grid boundary  that  is static  (hard).  The  line  will  not  move  as 
content  or  screen  orientation  changes.  An  example  of this  would  be the  toolbar  or  ribbon 
area  in a Windows  application.  It is glued to the top of the screen  even  though  it can  collapse 
and  expand. 

When  geometric  boundaries  are  dynamic  (soft),  they adjust during  usage.  Soft boundary 
regions  can  also  be interpreted  from  negative  space  defining  or  separating  control  groups 
based  on  gestalt  principles.  They  can  also  be  communicated  through  background  colors. 
We'll  get into  this  in the Elegance  chapter  on  graphic  design. A soft grid boundary  is denoted 
by a dashed  line. 

Soft  grid boundaries  accommodate  the following  GUI  behaviors: 

1.  The window  size  is reduced  or  enlarged  by the user; 

2.  Differences  in screen  resolution  between  devices; 

3.  Change  in screen  orientation  (e.g., portrait  versus  landscape);  and 

4.  Resizing  due to data volume. 

So...  with  the  distinction  between  hard  and  soft  grid lines  established,  let’s  dive  in and 

deconstruct  the most  common  screen  archetypes  and their  expected  behaviors. 

Menu  IxD Archetype  (Full Page or Screen) 

The  menu  archetype  has  no  personality  of its own.  It is  a chameleon.  It simply  takes  on  the 
personality  of its content. 

Two  alternative  menu  screens  are  shown  in FIGURES  29A  and  29B.  The  semantic  grid in 
FIGURE  29A  groups  the  objects  (movies)  by attribute  categories.  The  attribute  category  may 
be user-defined  with  a tag such  as  “My List”  or  be the  output  of a recommender  algorithm 
such  as  “Top  Picks  for...”.  The  grid design  reserves  a  static  header  region  at  the  top  of the 
screen.  It contains  a hamburger  menu  widget,  a search  control  and the triple dot icon. 

We  don’t  have  to  go far  at all to  find  our  first  UI  control  grammar  inconsistency.  Both 
the  hamburger  and  the  triple  dot  icon  are  used  to  represent  global  popup  menus.  What  do 
you  think  the  triple  dot  icon  indicates?  I really  don’t  care  which  icon  is used,  but  putting 
both  into the same  mobile  header  is an  act of IxD malfeasance  in my opinion. 

VISUALIZATION 

95 

Gv@o:  § 0.0% 

wll7sx @ 1:32  pm 

Hamburger 
menu  icon 

Group  by 
Attribute 

= 

My  List 

ea tines 

2 a—-F® 

Group  by 
Attribute 

Group  by 
Attribute 

Triple  dot 
icon 

Object 
Menus  (are 
the  content) 

Figure  29a:  Menu  archetype  screen  of movies  (objects) 

In  the  example  above,  all  three  object  menu  rows  have  the  same  graphic  design.  In 

FIGURE  29B,  three  different  object  menu  widget  visualizations  exist  inside  the  same  screen. 

The  upper  visualization  uses  a  cover  flow  layout,  which  is a  carrousel  utilizing  a  fisheye- 

view  presentation  technique  in the periphery™™.  A simple  horizontal  grid line  separates  the 
objects  (tablet  apps)  into  categories  based  on  attributes  such  as  “Editor’s  Choice”  and  “Best 
New...”  Using  three  different  visualization  styles  for  the  three  menu  regions  is effective  in 
not  only making  the object  types  distinct  but also  making  the page  attractive. 

The  header  area  in FIGURE  29B  uses a tab  control  to  filter  content  by attribute  category. 
The footer  contains  a group  of buttons  that behave  as  sub-attribute  filters  dependent  on  the 
top tab selection  for the primary  category. 

96 

UX  MAGIC 

Attribute  | 
Category  Jim 

Cover  flow 
(object 
menu) 

.. 

_  SRR  easier 

~Galy on the App Sir 

Best  New  Apps 

Object 
menu 

Object 
menu 

Figure  29b:  Menu  of objects  (apps)  on  an  iPad 

Catalog  IxD Archetype  (eCommerce) 

The  catalog  archetype  has  the  personality  of a pushy  shop  owner,  always  trying  to  sell  you 

more  stuff than  you  need  or  suggesting  a higher-priced  substitute. 

The  majority  of ecommerce  shopping  services  use  this  archetype.  It  is  optimized  to 

browse  the products  (objects)  for sale.  While  this  pattern  was  not  invented  by Amazon.com, 

their dominance  in the field has led most  other  sites  to copy them.  Even  if their  expression  of 

this  archetype  is suboptimal,  millions  of users  have  learned  it. It defines  their  expectation 

for  online  shopping,  including  working  around  any  inherent  usability  issues  with  this 

design  pattern.  If you  invent  a better  variation  and validate  it in the  usability  lab, your  new 
idea  will  likely be met  with  resistance  due  to  the  gap  in transfer  of training  between  your 
improved  version  and the market  reference  implementations. 

The  catalog  screen  in  FIGURE  30  is  not  Amazon,  but  it  documents  this  archetype’s 
common  characteristics.  A global  search  box  widget  sits  in  the  header  and  a  tab  widget 
in  the  grid region  below.  The  semantic  meaning  of the  tab  labels  varies  from  site  to  site. 
Most  often  it represents  product  (attribute)  categories,  analogous  to  department  names  in 
a large physical  store.  Other  times  it represents  a hybrid  of recommendations  and  personal 
information  as  shown  in the example  below. 

VISUALIZATION 

97 

Search 

Bread 
crumbs 

Cool  Stuf We Sell 

Things 

We Do tor You 

View 
controls 

Objects 

e 

Attn butes 

Global 
Filter 

° =" 
sor Arama 

“ 

(Attri butes) 

Your  Preterred  Store 

‘i 
ante 

A 

t 
| 
! 
| 
! 
| 

! 

infand  104  Key  USB  Standard 

|  Keyboard  TO0T°o 

! 
1 
| 
t 
! 
I 

!  Shq  USB  Keyboard  & Mouse 
1  Combo  -  Black 

Gamaias  Ares  V2 Essenuat 
Gaming  Keyboerd  4  Mouse 
Combs 

Stores  Near ZIP 

frye & 

*  Brand:  U« 

!  Frya &:  2627508  Brand  Prom 

1  Prys @ YOSTS8!  Brand:  Seg 

—— 
Aa 
@ 

Sores 

vec 

' 

Modet: 

a 

- 

~® 

£3  Store  Pickup:  Soto 

Oe 
in Campbell  CA  Mowe 
Stow 

'  UPC  : 
yo 
, 

Modet 

100! 

promise 

!  upc: 
j  oerre 
! 

Modet 
‘. 

Pramae 

{  3  Store  Pickup: 
mick up Today 
tm  Campied  "cA More 
Stems 

! 
| 

Oroer  Now  t& 

Oe ety. Orme NEREE 

AB  Corer 
flies  «  Tomorrow 
to  DP  95112 
Change  Zi 

Marting  st 

$1.99 
ir 

See  ore 
Now.  10 5.« 

j  fB  Store  Pickup: 
Today 
in Gonna  CA  More 
Stores 

| 
1 

sup 

Order  Now  to 

A  cocat@cwe rm NOWEE 
Tornorrow 

fd: 

ZiP  O5742 
marge  ZiP 

Startuyy st 

Sie 

! 

I 

@  divine | 

ee  ONS 
Now | 

= 

@  Local  Detvery, 
oe 

Tomorrow 

Grom  Now 

to  ZIP  96112 
Crarge  2P 

Rartrg  wt 

io 

See 

orice 

; 

(| 

@  smeprs:  iw  Mow, 30 ore 

B  emmy 

Woe 
wt 

© 

a 
Gedete 
— 

? 
i  ait 

- 
' 
ve 
| 

ey 

‘ 

Purpose 

7 

“terest 

pr 

EST  te 

ZIP  98112  Change  2 

$19.99 

acd  mom 

tf ordered by  7:00 pm EST 
}  mento  | 
! 
t 
j 
| 

$8.46 

# 

Assoc 

/ 
! 

| 
i 

| 
| 

| 
! 

Figure  30:  Typical  eCommerce  catalog  page 

t  ooGerad Dy  7:00 
ZIP  98112 Change  20 

pen  EST to 

$14.99 

Local 
= 
Actions 

In  the  central  content  region,  products  (objects)  are  displayed  based  on  either  search 
criteria  or  browse  path.  The  standard  toolbar  widget  found  in  this  archetype  is  placed 
above  the  central  content  region.  It contains  non-transactional  view  controls  to  alter  the 
item  order  (e.g.,  price  high  to  low).  It also  contains  a list-card  view  switch  control  to  alter 
the visualization  style for presenting  the  objects.  The  screen  shown  is in the  card  view  (the 
vendor  calls  it “Grid,”  but that  means  something  totally different  to us). 

In the  catalog  archetype,  the  standard  filter  panel  widget  position  is on  the  left  side  of 
the grid. It is used to refine the search  results  through  the inclusion  or exclusion  of particular 
attribute  categories  or attribute  value  ranges.  The  filter panel operates  independently  from 
the behavior  of the view controls  toolbar  in most  instances  of this  archetype. 

Funnel  IxD Archetype 
The  funnel  archetype  locks  users  into a serial  process.  I have  a love-hate  relationship  with 

98 

UX  MAGIC 

this  archetype.  It is very  aggressive,  but  sometimes  it is the  only one  that  is suitable.  It has 
the personality  of a traffic  cop who  makes  sure  you stay in your  lane. 

The  most  common  instance  of this  archetype  is  the  eCommerce  shopping  cart.  This 
design  pattern  is also  used  in consumer  tax  preparation  services,  software  installation  and 
product  configurators  (e.g.,  build  your  own  car  on  an  auto  manufacturer’s  website).  The 
funnel  archetype  is defined  not  only by screen  layout but  also  by the behavior  of breaking  a 
task  into  discrete  steps  spread  over  several  screens. 

For  eCommerce,  the  step  sequence  may  be  visualized  within  a  wizard  widget.  Best 
practice  graphic  design  indicates  the  total  number  of  steps  and  the  current  step,  and  it 
marks  the  completed  ones  as  well.  Aggressive  gamified  checkout  flows  no  longer  provide  a 
step  visualization.  Some  even  remove  the  back  and  cancel  buttons.  Please  don’t  make  your 
designs  that  aggressive. 

Most  eCommerce  sites  make  heavy  use  of game  theory  even  in the  shopping  cart.  We 

won’t  go into  that now.  An entire  chapter  dedicated  to that  topic  is coming  later. 

The  shopping  cart  funnel  typically  has  three  steps: 

1.  Summarization  of content  in “the cart” 

2.  Collection  of payment  and  shipping  attributes 

3.  Confirmation  that  the order  was  accepted 

At steps  1 and  2, it is typical  to try to  up-sell  additional  products.  The  second  step  from 
the Amazon  shopping  cart  is shown  below  in FiGuRE  31A.  It makes  heavy  use  of local  action 
controls  in  the  form  of links  and  buttons  to  allow  editing  of both  cart  contents  (objects) 
and  delivery  attributes.  The  most  important  local  action  is the  yellow  “Place  your  order” 
CTA  (call-to-action)  button.  This  transactional  control  completes  the task  and  generates  an 
instance  of macro-revenue  per the prioritization  matrix  we  learned  about  in the  Grammar 
chapter.  Its position  and  style  are  prominent  in the  grid.  It will be on  the  right-hand  side  of 
the page because  the expected  behavior  for time  direction  (e.g., next  screen)  is that  it moves 
to the right. This  is a carryover  from  expectations  set  in the calendar  archetype  or turning  a 
page  in a book  (in a left-to-right  language). 

A card  widget  is used  to  represent  each  product  (object)  in this  cart  screen.  As  shown 
below,  advertising  is blended  into the card content  to force exposure  in the page’s visual  scan 
path.  The  user’s  goal  is to verify  the  contents  of the  order  before  clicking  the  CTA  button. 
While  there  must  be business  utility  to  this  embedded  advertising,  I think  it destroys  the 
information  hierarchy  of both  the  card  widget  and  the  entire  screen.  It painfully  increases 

VISUALIZATION 

the task time needed  to review  the cart, which I find  disrespectful  to the user. 

1 

Shipping  address 

berry Ronentey 

=] 

Checkout  (3 items) 

— 

Peng DowntienSan  jose 

2 

Payment  method 

cama,  Vian ending in 266 

Local 

Pear,  BO  Mame an EAN?  & 

Add 2  pt card or promotion  cede 

actions 

3 

Review  items and shipping 

<- 

= 

Advertise 

\" 

po lj  ten  Sia de”  Seinen 
Choose  FREE No  Foss  smespiyg  ane 
Sew  meee. Lom Ov  Be Pree  ow  app 

reward 
Litre +, 

towards  yout 

Neat purchase  om 
rery,  Prem  morming  te  neght 

cer 

&  Object 

Guaranteed Getivery date: Jen. 30, 2019 + 

Sire 

Goce  3  bem 

ind  Wb  eens  (Benes) 

Rees  Wupped  fom  Amaro” 

ce 

(card) 

A  Omega 5 Alston Kish OF Chew Treats for  Chwens your Prime debvery eption 

Dogs -  WIth AlaskOmegs 
Fatty Acids -  For Shiny Coats & Itch Free 
Skon «Natura!  Hep b Joent Seppert + 
Promotes  Heart & Brain Heatth -  90 Count 

for EPAR DHA  = ©  Wednesday, 

SWEET 

Jan 10 
Sh 

Doe 

—- 

How  bre  Mmppeny  (atts  cat uteted! 
Powne  stripping  Oorceties  have  Omen  applied  te 

Sapam guartenan tesenen 
ms 

Note:  No  Global 
actions  on  this 
page.  User 
must  stay  here! 

Advertise 

& Object 

(card) 

sandeep  carbo  cr ear 

x 

roreenvncent  A  | OCAl  action 

Estimated  delivery: Feb.  4, 2019 - Feb. 8, 2019 
Reems 

Gegeed trom LotsOthers 

= 

Lipaderm  Gei Cap Stun and Coat 
Supplement  tor Large  Doga, 60 cont 

Chocre a  Gelivery  option 

Friday, Mm 1 

Ba 

+  een ant -Pamy 

\’ 
. 

ts 

rae  an aprtisiie arenes  gaint iat a 
peirgeeney  dae  hae  on 
Chomae FREE  No- fon 
Sw  POR oT ©  a  Rens inairabes Uttra-tast  deleery, Hom  mores to night 

she 

Guaranteed  delivery  date: Jan. 30, 2019 ©  yoo ores in  the neat 7 hours  anc J rminuten  ( Denes} 

Figure  31a:  One  step  of an  eCommerce  shopping  cart  page 

Consumer  banking  is another  domain  where  the funnel  archetype  is popular.  Acommon 
use  case  is for money  transfers.  In the funnel  variation  shown  in FIGURE  31B,  there  is always 
a large CTA button  to take  the  user  to the  next  step.  The  cancel  action  is represented  with  a 
simple link button  below  the CTA to minimize  any chance  of accidentally  exiting. 

This  is a very  clean  design from  PayPal where  effort  has  gone  into  optimizing  for clarity 
and  minimizing  errors.  An  error  in this  use  case  will  not  kill  a patient,  but  it is  a pain  to 
reverse  a financial  transaction  if you make  a mistake. 

100 

UX  MAGIC 

Figure  31b:  Send  money  sequence  in  PayPal  (first  3 steps;  there  are  more) 

Step  3 

Desktop  IxD Archetype  (OS) 

This  archetype  exhibits  personality  traits  common  to  therapists  and  psychiatrists.  It 

suggests  ways  to organize  your thoughts  and  feelings  even  when  you  don’t want  advice. 

The desktop  archetype  is used primarily  in operating  systems.  It utilizes  the full display 

surface  to  visualize  a container  for  applications  and  data  files.  For  operating  systems  that 

don’t  explicitly  expose  data  files,  there  may  only be  applications  presented  on  its  surface. 

Computer  file  access  can  also  be  packaged  as a dedicated  file  management  application  in 

order  to keep the  desktop  content  homogeneous  (apps  only).  The  first  GUI  desktop  designs 

such  as  the Xerox  Star  and Apple  Lisa  only exposed  documents  (objects).  An  application  was 

implicitly  invoked  via the Open action  of clicking on  a document  icon. 

The  desktop  archetype’s  primary  function  is  to  serve  as  a  launching  surface  for  a 
collection  of tools  and  tasks.  Once  launched,  the  applications  appear  in their  own  resizable 
rectangular  windows  on a large  display  or  take  up  100%  of the  screen  surface  on  smaller 
displays.  A  computer  operating  system  will  provide  implicit  actions  through  border 

VISUALIZATION 

101 

selection  plus dragging to rearrange  and  resize  open  windows. 

Computer  desktops  have  a hidden  grid that  can  be used  to  align  objects  when  a global 
auto-rearrange  action  is invoked.  This  is indicated  with  a few soft  grid lines  in FIGURE  32A. 
The  background  grid  applies  to  the  entire  display  surface.  Mobile  desktops,  due  to  their 
small  screen  size,  use  a fixed  grid to  maximize  icon  density  so  they are  never  misaligned. 
Customizing  the  organization  of  these  icons  is  done  through  local  action  gestures  that 
must  be learned  in advance. 

Can  have  an  implicit  grid to 
auto-arrange  icons 

User  manipulates 
application  location 

facebook 

Facebook  meips you corinect and shure with the peopte im 

your ite 

a 

4 

sg 

2 

a 

Launch  tray 

Widgets 

Figure  32a:  Mac  OS  desktop  with  widget  tray  open 

The  desktop  archetype  may  contain  built-in  widgets.  In  FIGURE  32A  from  the  Mac  OSX, 
the  widget  collection  is  visualized  with  a  right-side  pop-out  panel.  In  other  operating 
systems,  widgets  for  weather,  news  and  social  feeds  may  appear  directly  on  the  desktop 
surface. 

A global  toolbar  located  at  the  bottom  of this  archetype  screen  is standard,  but  its 
behavior  is not!  On the Mac,  it is called  the  “tray.”  The tray provides  a quick launch  point for 
frequently  used  applications.  It also  displays  a visual  status  (attribute)  dot below  an  icon  to 
indicate  that  an  application  is actively  running. 

FIGURE  32B  shows  the  bottom  of a Microsoft  Windows  desktop.  This  desktop  variation 
has a different  behavior  for its global toolbar.  Microsoft  calls  this widget the  “Taskbar.”  It is 

102 

UX  MAGIC 

optimized to display only what you are  currently working  on. Windows  also provides  a tasks 
popup  dialog containing  a mix of actions  and attributes  for managing  online  presence  (e.g., 
available  versus  busy). The popup  also contains  some  action  shortcuts.  Thumbnail  previews 
are  triggered  by the  mouse  on-hover  behavior  to  facilitate  object  inspection  without  the 
need  to open a full application  window. 

Mix  of actions  & attributes 
for online  presence 

juseep Tt 

Widget 

: 
| 
| 

+)  Windows  Media  Player 

Thumbnail  toolbar 

Tasks 

Go to MSN  home  page 

E-mail  inbox  (4 new  messa... 
View  Windows  Live Profile 
Send  an  instant  message... 

Available 

Busy 

Away 

Appear  offline 
Sign out from here (WIN7U.. 

& Windows  Live  Messenger 

+  Pin this  program  to taskbar 

Menu  to  launch 

Taskbar‘ 

Icon  for running  apps 

Figure  32b:  MS  Windows  taskbar  (widget)  to  manage  the  desktop 

Windows  utilizes  the  start  menu  as  the  primary  application-launching  widget.  Icons 
in the  taskbar  represent  currently  executing  applications.  In  contrast,  the  Mac  OSX  places 
high-frequency  application  launch  icons  on  the  left  side  of the  tray  and  running  instances 
of application  windows  as  icons  on  the right side. 

These  two  desktop  archetype  variations  have  different  conceptual  models!  Both 
are  valid  and  deliver  comparable  functional  scope.  While  at  times  they  use  similar 
visualizations,  they don’t  mean  the  same  thing.  Primary  actions  live  in different  locations, 
and  highly  visible  elements  in  the  same  location  exhibit  different  behaviors.  This  is  a 
textbook  example  of why consistency  with  a reference  archetype  implementation  is critical 
for  learnability  and  transfer  of training.  If you  have  only  used  one  of these  OSs  for  many 
years,  switching  to the other  is a cognitive  nightmare  for the non-geek population. 

VISUALIZATION 

103 

Portal  IxD Archetype 

The  portal  archetype  contains  a  collection  of  independent  content  frames.  It  has  the 
personality  of a sports  coach  who  always  defines  the team  roles  but leaves  the action  on  the 
field to the players. 

This  archetype  was  pioneered  by Yahoo  with  the  introduction  of the  My Yahoo  feature 
in the  late  1990s.  It assumes  users  define  the  content  they want  pulled  into  a screen  layout 
they  also  define  for  themselves.  With  social  media,  content  is  pushed  at  you.  The  social 
archetype  has  reduced  the  popularity  and  commercial  value  of consumer  portals.  This  is 
evidenced  by Yahoo’s  sale  to Verizon  Media  for scrap  money  and  Google’s  abandonment  of 
their  competing  portal  service.  However,  the  portal  archetype  is still  very  relevant  in the 
enterprise  and medical  domains. 

The  position  and  information  displayed  inside  each  frame  in the  portal  archetype  can 

be personalized.  Often  the  frames  can  be dynamically  expanded  and  collapsed.  Others  may 

disagree,  but  in my opinion  if personalization  is not  available,  I would  not  consider  a screen 

of  similar  appearance  and  content  organization  to  be  a  member  of  this  archetype.  The 

personalization  behavior  is just as  important  as  the semantic  grid and widget visualizations 

in defining  the  unique  personality  of the portal  archetype. 

FIGURE  33  shows a Yahoo  portal  page.  Global  controls  for user  profile  management  and 

email  access  appear  in  the  screen  header  along  with  a  global  search  control.  Underneath 

this  grid region  sits  a tab  widget  expressing  content  (attribute)  categories.  The  body  of the 

page  represents  media  articles  (objects)  of  interest.  The  size  and  position  of the  frames 

will  automatically  adjust  when  the  outer  window  resizes.  In  this  archetype,  users  cannot 
interactively  resize  content  frames,  a behavior  that  several  other  archetypes  do allow. 

In  consumer  media  portals,  a  significant  amount  of screen  real  estate  is  allocated  to 
advertising.  Advertising  can  be  placed  in a  dedicated  grid  location,  typically  in the  right- 
most  column.  Advertising  is also  interspersed  inside  the  content  to  force  readers  to  scan 
over  it on  their way to the information  they are  actually  interested  in. 

104 

Search 

YAHOO! 

UX  MAGIC 

ao 

Urtertsivenant  Home «Oscars  «Grammys  «= TV:  Movies: = Coletority  «= Munic  | Videus = Mavi Strwtimen 

@—  ge  Global  action 
Global  action 

tvrig 

Fotow Us 

The Liat This week's beat  Lohan's 

Ne first movie tn 6  five Be Peep's Gmmete 

= 

- 

first 
yeers bs aenat 

Rew Ste origeys betend | 
a 

Foenta Pirthe mrad! ort 
eam thet Aten eget 

Michael  Jackson  family  condemns  new documentary  on 
accusers 
L068  ANGELES  (AP)  ~  Micheet  Jackson's  fermty  orecrOers 

tart Moray  het te, are  Suro 

4)  that two men who scouse hen Of semua)  BUENO  therm as boys Nave rece wed renewed. 

See why people  are loving  Discover  it 
Cartremiber  Madeye sini “ly  Diaconer  Cacd  it eany to  manage  Getting 
(rest decmicn  *  Bee more wert Oncove  ©  wnring peoghe oer 

this card was a 

Ww 

TV Pilot  Season  2019:  TheWrap’s  Complete  Guide 

3?  pat eamaorn  —  ehen beosdrast 

neteoces  Gecade  atect Of Casere  O  rtAgective  Powe 

Sendd  become  ft  fekgee!  sores  Thevrap’)  Compare  networt  pact  Quake  ef  komm  poe  up 

Objects 

Former  Trump  aide says he witnessed  Kellyanne  Conway 
to the media 
feaking  information 
anc her MAensages  a6  SyTCed 
“Tem Sting On her INDtoD  writin  Ove siatement 
he ats at her dene texting  |  cam see whet! che 5  eaying  ”  CAT Seve aad about  Ketyawre 

So | Can tee. as 

have 

with  their  stories,  whether 
they  are  proven  or  not 

Objects 

CTA  (play) 

Objects 

‘Jagged  Little Pill’  Musical  Coming  to Broadway  This  Fall 
‘Show hawed on Alans Motasette’s  tenut atbum opened tar a premiare run  in Cambridge  Massachusetts © May 

Ad  action 

FREE 

( 

)  von 

: 

Get Your Maximum  Refund,  Guaranteed. 
Fie your simpie Federa’ ard  State return win Tumotaa 
Gort prey Beppent returns tee ase! 

tor FREE  No  tas trowiedge needed 

‘ 

! 
|  carnival 

‘ 

Ad  (action) 

Figure  33:  Portal  Yahoo  Entertainment 

Clicking  anywhere  within  a  content  frame  navigates  to  the  full  article  without  the 

affordance  of an  explicit  blue  hypertext  link  in the  example  above.  Enterprise  and  medical 
uses  of this  archetype  tend  to  provide  many  navigation  paths  (different  object  targets) 
emanating  from  links  inside  a single content  frame. 

Although  frames  are  technically  independent,  in sophisticated  portal  implementations 
two  or  more  frames  can  synchronize  their  content  in  response  to  one  interaction. 
Specifically,  clicking  in  one  frame  can  change  content  displayed  in  another.  This  type  of 
synchronization  behavior  between  frames  is called  their  “degree  of aggregation.” 

Three  degrees  of information  aggregation  are  possible  between  portal frames: 
1.  Autonomous:  All content  frames  are  independent  of each  other; 
2.  Master-Detail:  Hierarchical  content  synchronization  between  frames;  and 
3.  Master-Master:  Bi-directional  content  frame  synchronization. 

Consumer  portals  stay  at  the  autonomous  level  for  simplicity.  The  second-  and  third- 
degree  aggregation  behaviors  are  occasionally  used  in enterprise  and  medical  portals,  but 
only  for  professional  users.  The  content  relationship  between  frames  is derived  from  the 
underlying  domain  data.  Defining  the  content  aggregation  logic  is not  part  of the  portal 
end  user  personalization  process.  The  end  user  can  only  choose  to  include  or  exclude  the 

VISUALIZATION 

105 

optional  detail  frame  supplied  along with  the pre-built  master  frame. 

Social  Network  IxD Archetype 

What  personality  do you  think  this  archetype  has?  I would  say  it is that  of a gossip  who  is 
always  trying  to  steal  your  secrets.  There  are  also  more  assertive  ways  to  characterize  its 
personality.  I will  leave  that  to journalists  and  EU regulators. 

The  social  archetype  places  user-generated  content  into  a feed  widget  in the  center  of 

the  screen.  In  this  archetype  the  content  is the  primary  object  of interest,  but  advertising 

is interspersed  to  generate  revenue  in the  consumer  domain.  FIGURE  34A  shows  a Facebook 

page  that  contains  a  panel  on  the  left  side  of  the  grid.  This  is  the  standard  filter  panel 

placement  in many  archetypes.  However,  in this  example  it does  not  contain  filter  controls 

even  though the graphic  design creates  a visual  affordance  that it should.  The panel contains 

both  a menu  of objects  and  a launcher  for several  mini-applications.  It also  contains  a mix 

of local  and  global  actions.  I would  deduct  points  if a student  turned  in something  like  this 

panel within  a class  UX  design  project. 

Search 

Objects 

Nav.  Action 

Objects 

Local  action 

Global  actions}  ; 

if  Global  actions 

Global  action 

Global  action 

Local  action 

16th  anniversary  of  my  Kidney  transplant.  Thanks  to  Lyte  for 
gift  of  ite.  | am  so  Diessed  to  have  such  @  wondertul  support 

an  Seana 

Today  is  the 
Gonating  my 

couune ora 
cow 

© reins  icine 

ede 
O oes nomen malsioun  eee  eee 

Local  action 

& —r  © 

Ee] Gary  Meas | am always oo your 

support 

team  &  Lowe  you 

>] 

Feed  widget  in the  center 

Figure  34a:  Facebook  home  page  layout 

Global  action 

In  the  left  column  in the  LinkedIn  layout  (shown  in  FIGURE  34B),  there  is no  semantic 
similarity  with  this  same  grid region  in Facebook.  On  its home  page,  LinkedIn  uses  the  left 
column  mostly for personalized  analytic  information  and a Most  Recently  Used  list (MRU). 

106 

UX  MAGIC 

When  evaluating  several  social  networking  sites,  I could  not  find  a consistent  semantic 

mapping  for the left grid column. 

Search 

Analytic 

j 

Local  action 
Analytic 
Attributes} 
Local  action 

‘ 
oe 
[wee 

Global  actions 

Today's  news and views 

@ 

o  wets tomtom a  woe ma? 

©  What not to say st 6 job interview 

©  Mi cracks Beasties ‘whe wrote it? code 

2  Metts and talk proves tricky Comte 

Lewking for an expenenced Secvor  UK  Dewgner to  jam my Cloud Date ant Ar 
SBMDeNgh  loam al Ou brand new IAM design stude at Sen sone  i  you have 

vsiveeg congias putin, ive  iponting hy dag be  have tn 
(n Gate  end anstytics, 
ie 

experience  to  show  off  your  Chops.  then  ee  are  loosing  for  you  OM 

are proud of you Craft, gat #  kick out of 

 s | 

Pod 

Lorman  Education  Services: 

> 

ign Up Your  Team ar Orgarmraven tor the Mecsired CA SB1343  Treming  Tacey’ 
Calitorne  now  requires  employers  with  tive  oF  more  enpsoyers  to  provide 

——1  1... 

— 

Local  action 

Local  action{ 

: 

Le 
Feed  widget  in the  center 

Figure  34b:  LinkedIn  home  page  layout 

In  other  regards,  the  social  archetype  seems  to  have  standardized  on  the  following 

personality  traits: 

- 

Header  holds  search  control,  global  actions,  profile  and  an  inbox  icon. 

Central  region  is dominated  by the feed widget. 

Right column  is dominated  by recommended  content  and  advertising. 

CTA buttons  can  appear  anywhere. 

* 

Local  and global  actions  exist  for almost  every  content  frame. 

Card  widget  is overused,  representing  both  objects  and  attributes  in the  same  page 
with  the same  style of treatment. 

To  be  fair,  the  social  IxD  archetype  is  the  least  mature  of  all  those  included  in  this 
chapter.  Like  an  adolescent,  its  personality  is  still  forming.  It may  also  be  an  archetype 
where  conformance  to  a  reference  standard  does  not  matter  for  financial  sustainability. 
Witness  Instagram  and  Pinterest,  which  both  have  divergent  personalities  from  the  two 
samples  above. 

Tool & Canvas  IxD Archetype 

The  tool  & canvas  archetype  is used  in  a broad  array  of consumer,  business  and  creative 

VISUALIZATION 

107 

products.  This  includes  word  processors  where  the  canvas  holds  a  document  and  similar 
office  productivity  tools  such  as  spreadsheets.  It  also  includes  creative  tools  such  as 
Photoshop  or  Sketch.  FiGuRE  35a  is from  Sketch. 

This  archetype  is the  artist  personality  in the  family  of screen  design  patterns.  It is all 

about  enabling  creativity  and  self-expression. 

The common  characteristics  that  define  this  archetype’s  personality  are: 

- 

+ 

- 

- 

- 

Object  overview  (text or  thumbnail)  is shown  in left grid region. 

Center  screen  region canvas  holds  the objects. 

Property  sheet  widget  appears  in the right grid region. 

Toolbar  widget  in the header  area  holds  actions. 

Objects  are  created  by typing or drawing. 

Objects  are  positioned  via direct  manipulation. 

To  edit  an  object,  it must  be selected  in the  canvas  (or concurrently  in the  left-side 

tree). 

ere 

Toolbar  Widget  (actions  & attributes) 

». 

+  Seton  abet 
#@ 

+.  8@ 

# 

x  ites. 

5 

serie  CTA  button 
& 

>» 

Attribute 
Palette 

Figure  35a:  The  tool  & canvas  pattern  used  in the  Sketch  application 

FIGURE  35B  shows  an  elegant  freeform  iPad  drawing  application.  In  this  archetype 
instance,  the  toolbar  area  is placed  at the bottom,  metaphorically  the  location  of paint  and 
brushes  on  an  artist’s  easel. 

108 

UX  MAGIC 

OBJECTS 

ACTIONS  + Attribute  (behavior) 

ATTRIBUTES 

Figure  35b:  Consumer  user  tool  and  canvas  layout  on  a tablet 

The  analog  pen,  pencil  and  eraser  visualizations  are  a  combination  of  action  launch 

point  and  attribute  property  sheet.  Each  drawing  tool  presents  a  shape  that  provides  a 

preview  of both  its  action  (add  or  erase)  and  the  precision  your  fingertip  will  exhibit  as  it 

moves  across  the  canvas  area.  This  mashup  of action  +  attributes  in a single  toolbar  widget 

visualization  is not  commonly  used.  However,  in this  elegant  consumer  app  it works  well. 

All  actions  are  expressed  implicitly  in this  screen  and  are  local  to  the  canvas.  Global  actions 

such  as  creating  a new  canvas  are  found  in the preceding  screen. 

Workspace  IxD Archetype 

The  workspace  archetype  is  used  in  technical  domains,  such  as  medicine,  computer 
programming  and  manufacturing  process  control.  A  workspace  is  a  collection  of 
synchronized  child  windows  displaying  alternative  or  related  visualizations  of the  same 
content.  The layout  is typically  implemented  with  resizable  non-overlapping  child windows 
inside  a parent  window. 

To me,  the workspace  archetype  personality  is an  engineer,  whose  goal is always to keep 

complex  things  logical,  reproducible  and  organized. 

Users  can  define  and  save  combinations  of  child  windows  and  their  positions  to 
support  different  aspects  of their  work.  A saved  window  collection  is referred  to  as  either  a 

VISUALIZATION 

109 

“Perspective”  or  a “Space”  depending  on  the product  domain. 

FIGURE  36A  shows  a  workspace  for  calculating  cancer  radiation  dosage  and  delivery 
planning.  The four center  panels  are  synchronized  CT images  of a brain  tumor.  The  left-side 
tree  control  contains  the  anatomical  breakdown  of the  cranium,  including  organs  such  as 
the eyes,  which  need  to be avoided  when  aiming  the radiation  beam  at the tumor. 

Regetere 
Box 
sg. 
er 

“a  * 

ae 
Be 
Ee 
. 
> — 

& 
Bix 

” 
» 
- 
- 
- 
” 
“ 
- 

Figure  36a:  Example  of workspace  UX  for  medical  applications 

The  table  widget  located  at  the  bottom  of  this  screen  contains  the  delivery  plan’s 

quantitative  attributes. 

Integrated  development  environments  (IDE)  for  software  programming  frequently  use 

the  workspace  archetype.  They  coordinate  child  windows  for  coding,  debugging,  visual 

programming  and  GUI  building.  This  archetype  was  introduced  for software  programming 

in  Borland  C++  for  DOS  and  carried  forward  into  Windows a few  years  later.  It has  defined 

the  reference  archetype  for programming  tools  for decades. 

The  flexibility  of  this  archetype  supports  the  highly  indeterminate  nature  of  code 
programming  and  debugging.  FiGuRE  36B  shows  the  Eclipse  IDE  (integrated  development 
environment)  configured  for  Arduino  electronics  programming.  It  is common  to  find  the 
master  object  (aka  project)  on  the  left  side  of  the  semantic  grid.  Global  menus  and  the 
toolbar  are  placed  in the grid header  region—as  one  finds  in many  other  screen  archetypes. 

110 

UX  MAGIC 

Software  developers  can  move  and resize  the child windows  to maximize  their  personal 
productivity.  They may  even  spread  these  child  windows  across  multiple  displays  in some 

IDEs. 

@  Arduino  -  ESP_webServo/SDWebServer.ino  -  Eclipse  Arduino  IDE 
Run 

Project 

Search 

Refactor 

Source 

Edit 

File 

Navigate 
a 

Arduino 

Window 

Help 

imma ee  ieee 

Co ial Gl 
[a Project  Explorer 5 

[Q SOWebServer.ino  Li 
$2 

ar (SE ESP_webServo  Adafruit  HUZZAH  ES 

e  %  | e 

+ 

String  dataType  =  “text/plain”; 
if(path.endsWith("/"))  path  +=  "index.htm"; 

oo 

( 

© 
Be Outline  2 

eq 

“ 

an)  ‘%  a  2  ee  ** 
q 

;  #P  Binaries 
GB, Archives 
>  GD includes 

a hci 
i 
ah  dei ata 

Ge ESPE266mMDNS 
>  Gm ESPE266WebServer 
>  a  ESPE266WiFi 
>  Ge  SD 
»  Ge  SerisiDstainterface 
»  ie  SerialStringReader 
>  Gm  SPI 
>  Ge VoltMeter 

a Release 

{2 SDWebServer.ino 

if  (path.endsWith(".srce"))  path  =  path.substring(0,  peth./7 
else  if(path.endsWith(".htm"))  datatype  =  "text/hrml*: 
else  if(path.endsWith(".cos"))  dateType  =  “text/cas": 
else  if(path.endsWith(".32"))  datatype  =  *“application/ je 
else  if(path.endsWith(".png"))  datatype 
=  "image/png": 
else  if(path.endsWith(".gif")}  dataType  =  "image/gif": 
else  if(path.endsWith(".jpg"))  dataType  =  “image/jpeg”: 
else  if(path.endsWith(".ico")}  dataType  =  "image/x-icon™ 
else  if(path.endsWith(".xml"))  dataType 
else  if  (path.endsWith(".pdf"))  datreType 
else  if  (path.endsWith(".zip"))  datatype 

"cext/xml"; 
"application/; 
“application/z 

File  dataFile  =  SD.openipeth.c_stri)}7 
if  (dataFile.isDirectory()){ 

bath  +=  “/index.  Brm= z 

>  & a Arduino  Leonardo  -<CGt 
>  &&  serial  Arduina/Genuina Uno :COM4  | [7] Properties (f) Problems  €5 Serial monitorview  GJ Console  12  (i Scope 

<s 

, 

: 

SPi.h 
SO. 
VottMeter.h 
SEEKS 
DBG_OUTPUT_POF 
@  ©  ssid:  const  char* 
@  ©  password : const cl 
@  ©  host:  const  char” 

P 

y 

$?SBi  2a 

Stik Console  [ESP_web’ 

°} 

c.pPYOp._ 

CHI  SES  PSL  OOWEDSETVET  I  SREQUESTATCUMENTLZEY 

-iit.  _ZNi 4HardwareSerislD2Ev 
-lit._2N14HardwareSerialDOEv 
-prop._ZNi¢HardwareSerialD2Ev 

-prop._ZNl4HardwareSerialDOEv 
-prop._ZiVidHardwareSerial 

-prop._ZIVSiPAddress 
-Lit._  ZNSPrintSwriteEPKe 
-prop._ZN5PrintSwriteEPKe 

Total 

Figure  36b:  Example  of the  Eclipse  IDE  synchronizing  many  text  panels 

The  key  to  success  in  deploying  this  archetype  is  to  ensure  that  local  actions  are 
positioned  as  close  as  possible  to  their  objects.  Close  placement  can  be achieved  with  local 
toolbars  for child windows  or via right-click  mouse  menus. 

In a misguided  attempt  to be cool,  many  of the new  IDEs  have  a black  color  scheme  and 
have  removed  the  child  window  frames.  The  title  of each  frame  gets  lost  in the  sea  of white 
text  on  the black background.  FiGuRE  36c  shows  a popular  JavaScript  IDE where  the graphic 
design  interferes  with  the  grammar  visualization.  The  soft  grid  lines  and  boxes  used  to 
annotate  this  screen  correspond  to  the  child  windows  in  FIGURE  36B,  but  that  is as  far  as 
I can  go  to  describe  what  is happening  in  the  forest  of black  below.  If I took  out  the  grid 
annotation,  you  might  not  even  be  able  to  tell  where  the  child  window  regions  begin  and 
end. 

VISUALIZATION 

ia 

Atom:  Simple  editor  (master-detail) 

Nuclide:  Workspace  IDE  with  many  synchronized  panels 

Figure  36c:  Unclear  semantic  grid  in  an  IDE  using  the  workspace  archetype 

As  the  inventor  of  this  archetype  (and  several  of  the  others  in  this  chapter),  I feel 

obligated  to document  my disappointment  when  mediocre  graphic  design  reduces  usability. 

It violates  every  one  of the  graphic  design  principles  you  will  learn  about  in  the  Elegance 

chapter. 

Context  +  Detail  IxD Archetype 

The  context  +  detail  archetype  is  optimized  to  manage  a  deep  object  hierarchy.  It  also 
scales  well  when  each  object  has  hundreds  of attributes.  It  is the  “go-to”  design  pattern 
for  IT  administration  tools.  I think  of  it as  having  a  very  intellectual  personality  (like  a 
mathematics  professor)  because  it  is  always  trying  to  represent  abstract  ideas  for  which 
there  is  no  physical  analog.  It  is  for  professional  use,  and  domain-specific  knowledge  is 
required  in advance. 

The standard  semantic  grid for this  archetype  combines  a tree  control  holding the object 
hierarchy  on  the  left  side  with  a property  sheet  widget  displaying  attributes  positioned  on 
the  right.  Like  many  other  heavyweight  archetypes,  it includes  a global  action  menu  at  the 
top  with  a  toolbar  widget  below.  When  the  number  of attributes  is very  high,  they will  be 

112 

UX  MAGIC 

divided  into  attribute  categories  using  a  tab  control  inside  the  property  sheet  widget.  An 
example with  all of these  characteristics  appears  in FIGURE  37A  below. 

Toolbar  (actions, viewS_[gRReeR  MSs  Ts 

_ 

= 

. 

wt  poe 

a 

& objects) 

Tree  (objects) 

yoose  ASE 12.5  - 4 
pap 
r 
ASE 12.5 -63-s2 
Syoase 

©  1 Syme At 180- 

te fing 

ise 

+ 

SOGeoeeees 

2 
@  & Searty 
(D Sybase ASE 15-10.168.1146 

| 

 echieenonen 

ips 

_ 

a  FS 

Tabs  Object  instances 

TA  Server 
SQh Server /12. 87 Keererc  5/1/09  Sat dun 30 00:01:37 POT 2001 

Forms  =  Attributes 

Tabs  (Attributes)  [i 3 seves | eres 

creme] 
Loch Databere Servers / NextGen Servers / Syoase ASE /Sybone ASE 15.5 

ACERT 
ene SRSRSRPRERERERRRSES 
MURRELL 
ee lee 
CHE 
Liki 

Figure  37a:  Administration  tree  plus  property  sheet  layout 

As the user  selects  a branch  in the tree,  the property  sheet  updates  to that  context.  This 

is another  example  of expressing  a master-detail  relationship  in UX.  This  screen  also  uses 

tabs  to represent  open/active  objects  in a grid region  immediately  below  the toolbar  widget. 

Both  tab  control  sets  have  the  exact  same  visualization,  but  their  meaning  is different. 

One  is organizing  objects  and  the  other  attributes.  Points  will  be deducted  for this  in their 

usability heuristic  evaluation. 

This  legacy  screen  is  an  old-school  Windows-style  example.  The  context  +  detail 
archetype  does  not  need  to  be  ugly  and  contain  grammar  to  control  mapping  mistakes, 
though most  implementations  unfortunately  exhibit  both  personality  traits. 

A contemporary  implementation  of this  archetype  appears  in FIGURE  37B.  This  use  case 
is from  a software  suite  configuration  tool.  The  target  persona  is DevOps  engineers,  not  IT 
administrators.  I reference  this  screen  in the upcoming  Design  Language  section,  so  I won’t 
go  into  the  functional  description  here.  It will  make  more  sense  when  you  see  it together 
with  its archetype  sibling screens. 

VISUALIZATION 

ti3 

Global  actions}  equ  om 

me 
PRODUCT  BILL  OF  MATERIALS  (GOM) 
TIBCO  ActiveMatrix  BusinessWorks  5.11.0 

gem 

 teee 

oe 

senor 

cwxm  (I  Local  actions 

Bo BOM:  TIBCO  ActiveMatrix  Businessiorks  Softwares  $11.0 

©  © TIBCO  ActveMarn  BusinessWorks  Sofware  $11.0 

: 

Properties 

Peesartect 

Deca 

Netes 

MDB Crecknuen 

Product  Name 

TRC  ActrreMtatria  Ausinens  Works  Bott ware 

A  ke 
WOM AN 64 Be 
Onc.mentanon  juse  to  reference  apported  verwors: 

HP LOL On  A  64  Rarecen 
HP-UX  on WAG Maren  32-8 

ew 
a  Tree  control 
sr 
Soters  10  on  SPARC 
a  aormaan 
Scars  on 
<r 
a 
os 
08 
as 

(master) 
OBJECTS 

. 

Readme  Adder 

om 

 TIBCO  Enterprise  Message  Service  Software  62  0 

4 

ir] 

3 
© TBCO  Rendervous  Sofware  84.0 
we 
=  oe 

venom 

sro 

Gueute 

Sus 

 Peteanes 
“ 

Mea 

Bectrone 

Mott Cunent Vermon 
(tain 

in Downtoad  Se 

(Uses  rata? Manage 

ECOe  Nee-eye 

Pate  Seg20S7R7290 

Prartores  Scaported 
Urux 32 
Linus 64 
Weraows 3 

Wingows  64 

jens  32 
Linus 64 
wenger  32 

Windows  4 

Une  3 
Linus 64 
Weraoes  3 

Wiroows  64 

Property  sheet  widget 

. 

i 

' 
} 

i 
- 

© TBCO  Adminstrator  -  Enterprise  Edition  Software  5.6.0 
_ 

Suame  Org  wet  me betse 

—_ 

5 

(detail) 
Attributes 

i 

Figure  37b:  Contemporary  instance  of the  context  + detail  archetype 

In  spite  of the  domain  complexity,  this  archetype  sample  feels  more  like  a  screen  you 

could  use  all  day without  getting  a  headache,  right?  It  illustrates  clear  grid-to-grammar 

mapping,  the  expected  widget  behaviors  and  competent  graphic  design—traits  we  want  to 

exemplify  in every  digital  artifact  we  create. 

Dashboard  IxD Archetype 

The  purpose  of  the  dashboard  archetype  is  to  visualize  analytic  information.  Domain 
examples  include  business  financials  (profit  and  loss),  a  sales  pipeline  forecast  or  price 
trends  in  real  estate.  Analytic  dashboards  are  used  in  personal  fitness  trackers,  medical 
applications  and  just  about  every  other  software  domain,  including  games.  To  facilitate 
rapid  comprehension  of trends  and  differences,  charts  and  graphs  dominate  the  graphic 
design  and  information  hierarchy. 

Dashboards  have  a  bubbly  extroverted  personality.  They  shout,  “Look  at  me!  Look  at 

me!” 

The  “numbers”  displayed  in  analytic  dashboards  focus  on  quantitative  attribute 
metrics  for  the  primary  objects  being  tracked.  FIGURE  38A  contains  samples  from  three 
different  software  domains  to  illustrate  how  diverse  the  use  of  this  archetype  is.  The 
business  example  below  is for credit  card  fraud  management,  the  consumer  one  is for real 
estate  sales,  and the personal  one  is the Apple Watch  fitness  app. 

114 

UX  MAGIC 

~~ 

cdi  ——_—__.— 

» 

® 

Jv 
Z 
7 
¥v 

v7 
wv 
v 
4 
wv 

v 
v 

— 

OFFERS 
« 

SHOWINGS 

ENGAGEMENT 

TEREST 

MARCHES 

Website  activity  compared  to  city  average 

A 

Consumer 

Business 

Figure  38a:  Analytic  dashboard  variety 

Personal 

A  dashboard  visualizes  summary  information  for  a  family  of  related  objects.  The 

information  selected  for  placement  in  a  dashboard  must  support  decision  making.  If no 

decision  is facilitated  by the  dashboard,  then  it is just  artwork  to  impress  executives,  not 

real  IxD.  If you  want  to  learn  how  to  create  effective  dashboards,  I suggest  reading  any  (or 

all) of Stephen  Few’s  books  on  data  visualization®“**.  They  are  the  gold  standard  on  this 

topic in my opinion. 

The business  dashboard  archetype  shown  in FiGurRE  38B  displays  an  aggregation  of real- 
time  or  near  real-time  information.  While  typically  biased  toward  charts,  the tables  widget 
is actually  better  for  data  visualization  in some  situations.  The  semantic  grid  in this  style 
of dashboard,  if properly  designed,  visualizes  an  information  hierarchy  where  summary 
statistics  are  presented  at the  top  of the  screen  followed  by various  levels  of related  detail 
expanding  below. 

The  standard  dashboard  semantic  grid  contains  a  global  time  range  toolbar  at  the 
top.  The  next  region  down  in the  semantic  grid  should  contain  an  aggregate  summary  for 
the  most  important  measures.  A popular  visualization  style  for  data  summarization  is to 
display  large  numbers  with  trend  indicators  such  as  arrows  and/or  spark lines  charts.  The 
information  hierarchy  then  proceeds  from  top-level  summary  downward  to panels holding 

the  deeper  detail. 

RECHPES  ERROR 
* 
6 Ww 

VISUALIZATION 

115 

anrocipes [J  toast days  J  Compare 

to text period  Qcompore to prior your 

, Time  range 
toolbar 

SUCCESSFUL  2085 
3.5k 

—— 

TRANSACTIONS 

POLUNG CYCLE 

TOKENS 

4.2k 

for 

<a 

mina 

es  ooo 
__  _  ==  | 

200 

a  bias  ta  | Summary 

b ect 

j 
ma 

|  Object  details 
panels 

2 

' 

2 

: 

~ 

: 

€ 

i :  i 

oe  Ck  Bceere  Bore te ome Jo= 

@  uxoomcore  = @ lew cut 

‘4  Goo?  = 

& 

Jot 

: 

Bos  = 

Bae  = 

oo  = 

' 
' 
' 
| 
1 
! 
' 
| 
' 
' 

ro] @ i> i 

! 
' 
' 
! 
' 
! 
4 

ss 

LE ii! 

q 

Figure  38b:  Dashboard  for watching  transactions  with  a 3-column  grid 

| eI 

The  main  screen  body  region  typically  uses  a  vertical  grid  to  define  columns.  In  this 

example,  the  columns  don’t  have  a  semantic  meaning,  but  in  many  dashboard  screens 

they do.  Some  dashboards  allow  the  user  to  personalize  the  content  and  its location.  When 

several  topical dashboards  are  combined  into  a system,  it is common  to have a region  of tabs 

at the top. The tabs  will  organize  the collection  by either  object type  or  attribute  category. 

There  are  many  standard  behaviors  for  interacting  with  the  detailed  data  on  hover 

and  drill  down  both  for the  big numbers  and  charts.  This  is beyond  the  scope  of archetype 

definition.  Again,  I refer  you  to  Stephen  Few’s  books  or  the  data  visualization  book  by John 

Armitage  published  by the  IDF”. 

Swim  Lane  IxD Archetype 

The  swim  lane  archetype  organizes  object  card  widgets  within  a  columnar  layout.  Its 
personality  is hard  to  define.  It  is clearly  a  millennial  because  it is  optimized  to  support 
multi-tasking.  Maybe we  should  say it has the personality  of a circus  juggler. 

This  archetype  has two variations.  While  visually  similar,  their  semantic  grids are  quite 

different. 

116 

UX  MAGIC 

The two  semantic  grid variations  are: 
1.  Column  represents  an  attribute  state  (homogeneous  object cards). 
2.  Column  contains  an  object class  (heterogeneous  object cards  collection). 

In both variations,  the object card widgets  presented  in each  column  are  actionable. 
When  the  object  cards  in  the  swim  lane  are  homogeneous,  a  column  represents  an 
attribute  state.  You'll  see  this  variation  in project  management  products  such  as  Jira  and 
Trello  shown  below  in FIGURE  39A. 

Attribute  states  for only 
one  object  type 

>  Fy 4 

: 

1 ai q 3 

| Bi] B 

ail: i Mi  td § 
ai| 

Figure  39a:  Swim  lane  semantic  grid  in  project  management  tools 

The  typical  swim  lane  attribute  states  for  these  project  management  solutions  include 
To-do,  In Progress,  Review  and Completed.  The attributes  in the cards  hold the task content 
including who  the current  owner  of the task is. 

A heterogeneous  object variation  of this  archetype  is shown  in FIGURE  39B.  It is from  the 
cancer  Electronic  Medical  Record  (EMR)  that  I have  used  in other  sections.  It should  look 
familiar  to you by now.  This  screen  is the default  home  page  for doctors. 

Its  semantic  grid is composed  of vertical  swim  lanes  (columns),  each  holding a class  of 
medical  objects.  There  are  many  available  object classes.  The  ones  shown  in this  screenshot 
are: 

Appointments; 

Tasks; 

VISUALIZATION 

117 

Patient-generated  data  (completed  surveys  and  shared  diary entries);  and 
Patient  lab results. 

All'my patients 

 <  TueEAuG20  > 

Common  filters 

Approve 3 prescriptions 

day 

+  | 

4 FROM  PATIENTS 
2 URGENT 

i 
ff  a Pain survey 

8245  7 
| 
,;  ® 

+ 

l 

7 LAB  RESULTS 
1 ABNORMAL 

rr  of  B coc 

. 

l 

3 values 
out of range 
i] 

an 
aU 

4 APPOINTMENTS 
1 WAITING 

©  Som 

QO  30am 

Not 

©  11:30am 

@ 

Grnched te 

©  Ipm 

fn 

©  2:30pm 

a 

I 
! 
| 

4 
j 

| 

l 
i 
i] 

‘> 

2] 

re) 

Call patient 

| 
1  , 

) 

Li 
| 

@ 
9 
ea 

, Gi  Anprove  ?  prescriptions 

!  BE  Approve  survivorship 

;  © Feeling  dizzy  ait the  time 

BZ coc 

pare 
i 
J  @ 
|  ** 
‘ 

i) 

y 

Waiting 2 hrs 

,  iw 
1 
® 
i 
!  = 
'  e 

CBC 

Vie 

ding 

Surveys  a 

: 

ba, 
a 
1 Card  widget 

i 

F 

represents  Objects 

1  Dov 

! 

os 
ZB cac 
1  @ 
dur 

! 

I 

! 

i 

! 

I 

Vertical  swim  lanes  per  object  type 

Figure  39b:  Operational  dashboard  in a  medical  system 

An  object  instance  is visualized  with  the card  widget.  A local  action  menu  is provided  on 

hover  for every  card.  In the upcoming  Design  Language  section  of this  chapter,  I’ll walk you 

through  some  flow  sequences  using this  screen.  In human  factors  parlance,  both  command 

and control  can  be accomplished  in this  archetype. 

This  is  a complex  use  case,  so  let me  enumerate  some  ways  in which  the  semantic  grid 

and  archetype  characteristics  express  the conceptual  model  grammar. 

1. 

2. 

Objects  in the swim  lanes  can  be sorted  by arrival  time  and priority  attribute  value. 

Objects  can  be tagged with  “pins”  to create  a temporal  personal  data  subset. 

A filtering  toolbar  can  reduce  the cards  to only those  with  the urgent  attribute  value. 

Swim  lane  order  and visibility  can  be configured  like  a portal  archetype. 

Card  visualization  changes  when  they are  completed  (attribute  value). 

a 

Micro-analytics  attributes  in clinical  cards  flag out-of-range  values. 

Whether  it’s managing  homogenous  or  heterogeneous  object  collections,  I think  of the 
swim  lane experience  metaphorically  like the  “whack  a mole”  game  at amusement  parks.  In 

118 

UX  MAGIC 

that game,  every  time  you hammer  a few moles  back underground  others  pop  up to demand 
your  attention.  In  actual  use,  the  swim  lane  content  is always  dynamic.  Cards  flow  in and 
out  of the board.  Regardless  of whether  you  are  a doctor  or a project manager,  your  goal is to 
reduce  the number  of cards  to zero,  which  in theory  is possible  but in practice  is not. 

Report  IxD Archetype 

There  is a fine  line  between  a  digital  report  page  and  the  dashboard  archetype.  I’m  going 
to  treat  them  separately.  Others  may  claim  this  is  a  distinction  without  a  difference.  The 
difference  in  my  mind  is that  report  content  is  for  reading  only,  it is  not  actionable  on 
screen.  The  report  is your  grandfather  personified,  containing  more  historical  information 
than  anyone  in the family cares  to know. 

In  digital  reports,  UI  controls  are  provided  to  set  data  value  ranges.  Controls  are 

also  provided  so  the  user  can  modify  the  chart  types.  But...  these  controls  are  all  non- 

transactional.  If you  need  to  take  action  based  on  the  information  contained  in the  report, 

you will need  to go somewhere  else—usually  a different  system  or  tool  UX. 

The  report  archetype  focuses  on historical  attribute  trends  for a particular  object.  It will 

also  present  a statistical  summary  and  aggregate  breakdowns  of these  attributes.  A Google 

analytics  report  is shown  in FIGURE  40.  It displays  website  tracking  data.  In this  report,  the 

page  is the  object.  Reports  can  range  from  very  simple  static  examples  that  mimic  a paper 
printout  to complex  interactive  versions  where  the  data  can  be refactored  in many  different 
ways. 

Global 

Actions 

Google 

Anaiyt 
———- 
rage 
RG  ee  a 

Parent  Object 

nee  Ca 

se8 

Parent  Actions 

80 Dasrecanss 

4  oO 

et 

anaes 
perme 

mer eemrtmen  nme   _  Local Objects 
oc"  == 
, 

Local  Actions 

mamestiasinalianinhenaiiicanes 
heh 

Feb2,2013-Dec3t,2013-  | LIME  range 

* 

control 

i=  =  %  "  Local Views 

rin 
Fitter’  ae 

—" 

ali  Lotus NN sAanad anh dl ttt 
== =~ |=:  Local Actions  +=  <  ==  feelers  | Local  Views 

Attributes 
Toolbar 

oles 
= 

| 

, 

—_ 

pen  BEE Canam  My cz) 

m= 

“se 

ssn! 

i  Attributes 
Toolbar 

Figure  40:  Report  on  website  clickstream  data  tracking 

come  3 

om 

as 

00 

VISUALIZATION 

119 

The  semantic  grid of an  interactive  digital  report  usually  contains a filter  widget  panel 
and/or  an  object  menu.  Either  panel  type can  be placed  in the top region  or  in the  left-most 
grid column  of the  screen.  Beyond  this,  there  is no  standard  for  the  content  in the  central 
region  of the  screen.  It will  be filled  with  one  or  more  content  blocks  containing  tables  and 
charts.  Within  individual  content  regions,  it is common  to  have  non-transactional  local 
actions  and  view  controls  to  further  explore  and  summarize  the  data.  This  results  in many 
embedded  tabs  and toolbar  widgets  within  a single screen. 

Calendar  IxD Archetype 

The  calendar  archetype  is  another  digital  artifact  that  mimics  an  analog  paper  solution. 

Its  uber  goal  is to  keep  you  from  being  late  or  missing  an  appointment.  The  personality  I 

associate  with  it is that  of an  effective  assistant  who  never  forgets  anything. 

Time  is represented  in alternative  table  widget visualizations  for week,  month  and year. 

A simple  list  control  will  show  appointments  for a single  day. Within  the  day view,  there  are 

two  standard  presentations.  One  is called  an  “agenda  view.”  It shows  appointments  in the 

list  without  any  white  space  reserved  for  unfilled  time  slots.  The  other  layout  variation  is 

the full day view, where  time  cells  remain  evenly spaced  even  if nothing  is in them. 

The  full  calendar  archetype  screen  contains a left-side  filter  panel  widget  as  shown  in 

FIGURE  41. 

Global  Actions 
7 

——— 

Time  view 
=  Co 

te 

January 

2019  Object 

Search  over  time 

Attribute  °"™ 
Filters  cum 

Object  “issem 

alternate  sets  @ em 

(overlay  @*°r" 

content in grid)  2=" 

Object  Master  ;: 

Control  : 7+  “¢ 

SEAT  OLE 

GE  BR 

Implicit  Local  action 
res (double-click  in cell) 
to  create  new 

Appointment  Objects  sit 
in time  soft grid that 
scales  dynamically 

LIE  IONE  IN  CLIT 

TEM 

er renee  ee  sn ee  ee 

Figure  41:  Calendar  archetype  from  Mac  application 

120 

UX  MAGIC 

The calendar  side panel can  contain: 

- 

- 

- 

Attribute  category  filters  to reduce  the content  displayed  in the table. 

Object filters  (more  than  one  data  source  can  be visualized). 

A zoomed-out  master  control  (e.g., Month  picker widget,  lower-left  corner). 

Action  button  to create  a new  appointment. 

View  controls  for the time  range  and  specific  day. 

In the calendar,  table  cell color provides  a very effective  visualization  of the appointment 

type attribute  (e.g., red for important,  grey  for notes). 

I hope you  will  agree  that  the  de  facto  standardization  of this  archetype  allows  you  to 

switch  between  different  calendar  applications  with  a minimum  of pain.  However,  we  are 

not  100%  there  yet.  Standardization  of  the  recurring  meeting  dialog  box  behavior  still 

eludes  us. 

We  have  traversed  through  the  landscape  of 13  frequently  used  UX  screen  archetypes. 

Hopefully,  despite  their  diverse  personalities,  they have  all become  your  friends. 

In practice,  they all need  to work  together  as  a team  to  support  your  conceptual  model. 
However,  please be a minimalist  and  only invite  the smallest  number  you  need  to the party. 

Recipe  Step 3—Craft  the  Design  Language 

UX Architecture 

IxD  Language 

Widgets 

Hb 

Components 

The  concept  of  pattern  languages  is  credited  to  the  architectural  theorist  Christopher 
Alexander.  In his  seminal  1964  book,  Notes  on  the  Synthesis  of Form*8*°2°,  and  several  later 
books,  he explores  the relationship  between  social  and physical patterns  that repeated  over 
centuries  in both urban planning and individual building design. His ideas were  embraced by 

VISUALIZATION 

ed 

software  engineers  right away.  The  idea  of reusable  patterns  that Alexander  proposed  could 
be  applied  to  the  infinitely  flexible  media  of software  for  improving  code  reuse,  education 
and documentation.  Software  design patterns  are  not  unique  to UI/UX.  They have been  used 
in database,  network  and API  coding  for decades. 

Not  a UI Style  Guide! 

One thing I need to clarify before  you continue  reading this section  is that a design language 
is NOT  what  we  recognize  today as  a UI style guide. 

Today’s  UI  style  guides  focus  mainly  on  branding  and  graphic  design.  They paste  their 

shape,  color  and  font  preferences  onto  standard  GUI  component  and  widget  libraries. 

Occasionally,  and  mostly  by accident,  they  contain  a  semantic  logic  snippet  that  could  be 

relevant  to  design  language.  Unfortunately,  they  all fail  the  completeness  test.  Incomplete 

bits  and  pieces  of  interaction  logic  without  a  comprehensive  grammar  do  not  a  design 

language  make.  The  upcoming  Myth  chapter  will  describe  this  mess  in detail  and  explain 

how what  you  are  learning  now  can  be supported  or  contradicted  by industry  style guides. 

It’s About  IxD  Policy 

Design  languages  document  IxD  policy!  Their  theoretical  goal  is  to  define  the  semantic 

interoperability  rules  across  the  levels  of UX  design  patterns. 

In other  words: 

What  the patterns  mean; 

Howto  combine  them;  and 

Whento  repeat  them. 

- 

- 

In  practice,  a  design  language  specification  coordinates  the  consistent  assembly  of 
components,  widgets  and  archetypes  into  a complete  system.  When  you  adhere  to  design 
language  policy, you go a long way to minimizing  user  cognitive  load  across  the end-to-end 
experience  system  you create. 

Beyond  the Trivial  Case 
Non-trivial  UX  designs  contain  more  than  one  screen.  Even  products  of  limited  scope 
require  multiple  archetypes  to communicate  their  functionality  and behavior.  Note,  I wrote 
“dozens,”  not  “hundreds”  and  certainly  not  “thousands  of screens.”  Your  dense  grammar 

122 

UX  MAGIC 

CM will result  in the lowest  possible screen  count.  Great!  You will select  the most  appropriate 
components,  widgets  and archetypes  to visually  express  that  grammar—also  great! 

But...  there  is much  more  to  defining  a complete  IxD.  You  need  rules  to  specify  pattern 
interoperability  in  order  to  achieve  a  comprehensive  and  consistent  visualization  of your 
conceptual  model.  Formal  specification  of these  rules  has many  benefits. 

For the  technical  team,  it helps  to: 

Coordinate  different  archetype  visualizations  of CM grammar. 

Map the IxD  grammar  to domain-specific  archetypes. 

Leverage  the best  practices  of known  and  usability-tested  screen  templates. 

Accelerate  sketching  because  it becomes  a top-down  composition  process. 

Establish  a common  vocabulary  within  the  design  team  and  stakeholders. 

Accelerate  the design  and execution  of the product  lifecycle  including  QA. 

It  accelerates  product  development  because  you  can  “avoid  reinventing  the  wheel” 

over  and  over.  At  least  80%  of the  detailed  screens  that  need  to  be  specified  can  leverage 

prefabricated  templates  if you have  a solid  design language  in place.  However,  the remaining 

20%  will  require  some  customization  or  new  invention.  A design  language  will  be  most 

successful  when  standard  tools  and UI code  libraries  accompany  its deployment.  This  makes 

following  it the path of least work  for everyone. 

For  end  users,  the  obvious  benefits  include  the following: 

Improved  usability 

- 

- 

Reduced  learning  time  (via transfer  of training) 

Lower  barrier  to adoption 

Error  reduction  (particularly  for systems  with  safety consequences) 

Creating  a UX design language  is a key business  success  factor  in ensuring  large systems 
and  product  suites  are  usable.  It is recognized  as  a best  practice  and  a modern  necessity  in 
our  field.  To  practice  large-scale  IxD  is simply  not  feasible  without  this  fourth  level  of IxD 
pattern  definition. 

VISUALIZATION 

123 

Risk  Management 

However,  design  languages  are  not  without  their  risks  and  downside.  They can  be prone  to 
misuse  in  scenarios  they  were  not  invented  to  cover.  Also,  even  within  a  single  company, 
one  size  may  not  fit  all  needs.  In  theory,  a  medical  product  company  could  have a single 
design  language.  In  practice,  separate  language  specifications  are  required  for  patient- 
facing  modules  and  clinical  modules.  These  two  design  language  variations  will  differ 
significantly  in  acceptable  levels  of information  density,  vocabulary,  archetype  selection 
and UX architecture. 

Furthermore,  the  dependence  on  pre-designed  patterns  at  any  level  often  leads  to  the 
mistaken  belief  that  usability  testing  is not  required.  This  can  be a particularly  dangerous 
assumption  when  patterns  are  adopted  into  a  domain  for  which  they  were  not  originally 
intended.  The  bottom  line  is  that  while  design  languages  greatly  facilitate  usability, 

following  them  does  not  automatically  guarantee  it. 

For  a design  language  to be sustainable,  it must: 

1.  Undergo  constant  evolution  as  requirements  change; 

2.  Beembodied  in tools,  templates  and  code  for low-cost  consumption;  and 

3.  HaveaQA  process  within  the execution  and  validation  development  stages. 

The  UX  management  mantra  for  design  language  ownership  is to  continually  repeat, 

“Rule  making  and  rule  breaking  are  the  same  creative  activity.”  In breaking  a design  language 

tule,  if the result  turns  out  to be better  AND  is generalizable,  then  the new  invention  should 

be incorporated  back  as  the  standard.  This  can  have  economic  consequences  if you  need  to 

back-propagate  changes  to currently  shipping  products. 

It  is  also  important  to  remember  that  there  will  always  be  fringe  cases  no  design 
language  can  cover.  These  fringe cases  don’t  merit  documentation.  Doing so would  increase 
their  likelihood  of erroneous  reuse. 

Deconstruction  Again 

A great deal of professional  experience  is required to specify a design language  from scratch. 
It is in  fact  a  highly  specialized  UX  skill  with  few  experts  available.  What’s  more,  since  it 
needs  to  be  domain-specific  there  aren’t  many  published  examples  to  learn  from.  Most 
are  proprietary  and  considered  a  trade  secret  because  they  are  neither  copyrightable  nor 
patentable. 

124 

UX  MAGIC 

Do Design  Patterns  Get  Stale? 
The  common  GUI  design  patterns  described  in  this  book  are  unlikely  to  disappear  as 
technology  progresses.  New  ones  will occasionally  be invented,  but they rarely replace  old 
ones.  From  an  evolutionary  perspective,  this  is actually  kind  of disappointing.  | expected 
that  many  of the patterns  | invented  would  have  been  replaced  with  better  ones  by now. 
In  1963  Douglas  Engelbart?!  invented  the  mouse.  He  thought  it would  only  last  10 years, 
then  be  replaced  with  something  better.  Twenty  years  later  it was  used  in the  first  Apple 
Macintosh  computer,  and  we  still  use  it today.  More  relevant  to this  book,  most  of the  GUI 
controls  invented  over  the previous  decades  remain  in use  even  as touch  and  gesture  have 
become  the  most  prominent  input modality. 

It also  appears  that we  are  entering the trough  of disillusionment  with  voice  interfaces.  The 
hype around  chatbots  and smart  speakers  is starting to wane.  Conversational  UX will  rarely 
compete  with  GUls.  There  is a  basic  human  factors  reason  for this.  Voice  communication 
is much  slower  and  more  error-prone  than  direct  manipulation  interfaces.  So,  it is safe  to 
forecast  that  conversational  UX will  not  replace  the  majority  of GUI  design  patterns.  It will 
only supplement  them.  Conversational  and  agent technology  will  continue  to improve,  but 
humans  will  not  evolve  in their  efficiency  in interacting  with  it—at  least  not  until  we  have 
chips implanted,  which  is both a real-life  and  science-fiction  nightmare  in my opinion. 

Since  chatbots  will  coexist  with  GUls,  it remains  imperative  that  within  the  same  system 
they utilize  a common  grammar  definition. 

The  following  chapter  section  will  illustrate  the  degree  of coordination  and  integration 
detail  at  which  a  design  language  operates.  It  won’t  instruct  you  on  how  to  create  one, 
but  you  will  understand  the  scale  and  scope  required  when  you  are  finished  reading.  To 
communicate  effectively,  I will  take  a  deconstructionist  educational  approach  again.  We 
will  review  a small  cross  section  of design  language  examples  from  two  different  domains. 
The  first  example  focuses  on  widget  and  archetype  coordination.  The  second  focuses  on 
intra-pattern  grammar  (object  and  action)  consistency  rules. 

Widget  and Archetype—Design  Language  Rules 
Our first design language  example focuses  on  the consistency  rules  for widget and archetype 
coordination.  It also  contains  useful  pointers  on  global and local  action  placement  as well  as 
a bit of graphic  design  semantic  color  coding. 

FIGURE  42  shows  the  main  screen  from a software  configuration  tool  UX.  This  tool  is 
used  to manage  the release  of a huge product  suite.  A single  suite  release  contains  software 
modules  for  many  operating  systems.  Fortunately,  you  don’t  need  a  deep  understanding 
of  the  technical  use  case  to  recognize  how  the  design  language  rules  work  together  to 

VISUALIZATION 

15 

minimize  cognitive  load. 

Header with  Br ear  Wks:  0k  Ueariann 

ato 

object identity 

TIBCO  ActiveMatrix  Business Works  5.11.0 

sevonn 

Toolbar 
oman  GE  with  CTA 

;  $self  nnnnRN 

attribute  1} BOM  TBCO  ActveMawk  BusinmasWorks  Software 

5.11.0 

0  z 

: 

standing 

°  D TBCO ActveMarix  Busiwesivorks  Gotmware  6116 

. 

pte 

ere  mote 

ate 

MOF  Chere 

Product  Sane 

TAR  Actrwekdanis  Pironees  Works  Softeae 

out 

Tree: 

Level  1 BOM 

Level  2 Product 
Level  3 Component 

Waveadanaectes 

Seni 

Linas  O48 

pidntiapies 
bot  o oe 64 

etnenen 

camesanee 

TD TCO  Emerpise  Message  Service  Soteare  6.2.0 
a 
Pe 

© TBCO  Renctervous  Software § 4.0 

TD TSCO  Runtime  Agent Software 5.2.0 

( NBCO  Agmrvstrater  - Enterprise  Ecition  Softwar  5.8.6 

4 

a 

4 

4 

GS 

—_ 

reat 

tose 

$ somes 

Rephacet  Costent  vernon 

Gacrrone 

were 
enunabone 

Visite in Oerrmoas Siar 

mamebones 

: 

Umass 
renee 

canst 
more 

unees 
ronteen 

Figure  42:  Detail  +  context  archetype  screen.  Tree  holds  object  hierarchy 

This  screen  uses  the content  +  detail  archetype  following the most  common  expectation 

consisting  of a tree  widget  on  the  left  and  the  property  sheet  widget  on  the  right.  The  bill 

of material  (BOM)  is the  parent  node  in  the  tree  with  the  orange  icon.  This  UX  is similar 

to  hardware-manufacturing  applications  where  the  BOM  hierarchically  describes  every 

element  of the  automobile  from  the  outer  sheet  metal  down  to  the  transmission  nuts  and 

bolts.  You  may  recall  this  screenshot  from  the  previous  section  where  I introduced  the 

context  +  detail  archetype.  I said  it scales  well  to  huge  data  sets.  For  commercial  airliner 

manufacturing,  the BOM  object  tree  would  have  millions  of leaf nodes. 

In this  case  study,  the  BOM  defines  a  software  suite  configuration.  Each  configuration 
contains  a  set  of products.  Products  contain  components.  The  word  “component”  in  this 
context  is a container.  It includes  code  modules,  documentation,  release  notes  and  even  the 
DVDs  for installation,  if you  choose  not  to  download  it. Sorry,  but  I can’t  change  the  screen 
terminology.  This  is a real  system,  not  a hypothetical  one.  It was  created  using the  process 

described  in this  book. 

The  conceptual  model  has  four  objects.  Its  grammar  matrix  is shown  in TABLE  17.  The 
objects  are  the  BOM,  the  products,  the  components  and  engineering  change  orders  (ECOs). 
The  BOM  can  be thought  of as a project  folder.  The  BOM  represents  the  item  a customer  can 
purchase.  The product  level  is not  sold separately. 

126 

UX  MAGIC 

Create 

Edit 

Update 

Import 

Obsolete 

Rollback 

Checkin 

Save 

Release 

eee | 

X 

X 

Component  eae 

ea  ed 

Table  17:  Object-Action  grammar  for  software  configuration  and  release  tool 

FIGURES  43A  through  43D  all  contain  the  same  screens  but  with  different  annotation. 

These  are  the most  frequently  used  screens.  Comparing  them  side  by side  demonstrates  the 

consistent  expression  of several  design  language  details. 

All three  screens  consistently  have: 

A 50/50  proportion  two-column  semantic  grid. 

The same  shared  header  +  toolbar  region  design. 

The  same  placement  of global  actions. 

CTA button  always  at the far right in the toolbar. 

Same  tab order  in the property  sheet  widget. 

Context  +  detail  archetype  pattern. 

- 

- 

- 

- 

- 

ibis 

acc  eaaadpasenpiacouns 

LTR ACRE Maneatis  fomene 2610 

Detail 

Context  2a  — 

== 

=: 

Context  2b  = 

Figure  43a:  Context  +  detail  archetype  in the  three  main  screens 

You  can  conveniently  compare  between  screens  to  see  which  part  is the  context  and 

which  is the detail  in FIGURE  43a. 

The  left  screen  contains  the  master  BOM  object.  The  center  screen  displays  the 

VISUALIZATION 

iy 

component  object.  The  component  screen  is composed  of three  widgets,  a form,  a property 
sheet  and a table holding the binary file names.  The DevOps  user  can  only include  or exclude 
a file in the  configuration;  they cannot  edit  the binary  itself.  This  system  does  not  hold  the 
source  code.  The  right-side  screen  shows  the  engineering  change  order  (ECO)  object.  Like 
most  manufacturing  systems,  there  is  a workflow  approval  process  before  components  can 
be added  or removed.  The ECO  object screen  contains  a feed widget capturing  the back-and- 
forth  conversation  regarding  a change  request. 

=  Form 

widget  » 

Prop  Sheet 

Note:  Property  Sheet 
is in the same  position 
on  every  screen 

="  Table  widget 

Figure  43b:  Consistent  use  and  position  of GU]  widgets 

All three  screens  consistently  place the property  sheet  in the same  semantic  grid region 

as  shown  in FIGURE  43B.  A form  widget  is used  instead  of the tree  control  in two  of the three 

screens  as  the context  element  in the  archetype.  Regardless  of the widget  type,  the context 

area  in the  semantic  grid is always  positioned  to the top left below  the header. 

FIGURE  43C  annotates  the  design  language  visualization  rules  for actions  and  attributes. 
Keeping  the  attribute  tab  names  in  a  consistent  order  across  the  three  property  sheet 
instances  is important  for both  learnability  and usability. 

128 

UX  MAGIC 

Same  action 
grammar  and 
CTA  position 

P00 Poterorme Mirnange Bere  Rothomey 6.2.0 
Ty POCO Acosta  Ratrenetnte HO Heenan 3.85 
{0  ACO taengee ne terion sapere  ren 46.8 

RRO ferterene 

homeme B40 

Same  tab  names 
and  order  in 2 
property  sheets 

Figure  43c:  Action  and  attribute  naming  conventions  and  positions 

The  design  language  for this  system  includes  semantic  (object)  color  coding.  It can  be 

seen  in the headers,  CTA buttons  and the tree  icons  annotated  in FIGURE  43D.  Color  reinforces 

both  the object types  and their  logical hierarchy.  The  BOM  is orange,  the component  is blue, 

and the ECO  is green. 

Any  distinctly  different  colors  would  be  sufficient  here.  What  defines  a  “distinctly 

different  color”?  Let’s  hold  that  question  for later.  When  you  get to the  Elegance  chapter,  you 

will  learn  the  human  factors  of IxD  color  selection.  These  colors  have  meaning.  They don’t 

come  from  a corporate  branding  guide,  and  anyone  should  be able to tell them  apart. 

Every  object  type  has  a 
color  (e.g.,  components 
are  light blue)  and  its own 
icon. 

Figure  43d:  Color  use  in the design  language 

VISUALIZATION 

129 

Just  for the  record,  FiGURE  44  shows  an  additional  screen  from  this  tool  UX  that  uses  a 
different  archetype.  It is multi-panel  menu  screen.  The  color-coding  rules  are  also  applied 
in this  screen.  You  can  think  of this  screen  as  the configuration  landing  screen,  but there  is 
a dashboard  level  above  it, which  is why you  see  a home  button  if you  look closely.  Note  that 
for dynamic  end user  personalization  the left-side  grid region  contains  an  MRU  list. 

oo  Home 

Open  - 

New  > 

Recent 

f  - 

sea 

Go 

Welcome  Sazevedo  Logout 

Welcome  Sazevedo. 

- 

° 

Open  an  existing  doc 
Create  a  new  one 

And  search  ... 

[> 
° 

e° 

ee? 

* 

FS] New  Product  (BOM) 

“an 

New  ECO 

Group  Activity 

Reports 

FAQ 

Help  Docs 

Janice  updated 

© TIBCO  Administrator  -  Enterprise  Edition  Software  5.8.0 

Janice  completed 

©) Task:  Finish  a thing  collected  to an  ECO 

Barnaby  created 

() The  name  of a component 

Janice  released 

(© The  name  of a new  component 

Robert  saved  a  draft  of 

© Another  name  but  this  time  maybe  a BOM 

Janice  just whaled  on 

©) 4 Tasks:  Name  of an  ECO 

Barnaby  added 

© Components  added  to  a BOM 

Janice  created 

(™ The  name  of a new  Component 

Figure  44:  The  landing  page  screen 

This  example  demonstrated  how  the  design  language  rules  coordinate  pattern 
visualization  across  screens  of the  same  archetype.  Next,  we  will  examine  how  a  design 
language  works  across  alternative  archetypes  and  different  user  roles. 

Grammar—Design  Language  Rules 

The previous  example  focused  primarily on  archetype  and widget pattern-level  consistency. 
A design  language  also  specifies  the consistency  rules  for actions  and  objects. 

Once  again  utilizing  the EMR  case  study,  we  are  going to separately  shadow  one  action 
and one  object as  they appear  in different  archetypes.  We will observe  their logical behavior 
and the patterns  chosen  to visualize  them.  You  can  think  of this  as  a forensic  user  research 
exercise.  Instead  of following  customers  around  with  a camera  and clipboard,  we  will follow 

130 

UX  MAGIC 

two  grammar  elements  through  their  workday.  In addition,  we  will  observe  how  the  object 
dynamically  adjusts  to accommodate  the  doctor  and clerical  staff personas  inside  the same 
experience. 

The  relevant  portion  of the  conceptual  model  grammar  is presented  in TABLE  18.  Don’t 
fret  about  complexity.  You  won’t  need  a medical  degree  to  understand  the  design  language 
rules.  As  you  can  see,  there  are  many  objects  and  actions  in this  system.  The  ones  we  will 
follow  are  circled  in red. They are  the Appointment  object  and the Void  action. 

Accept  Reject  Delegate  Approve 

Refer  Transfer 

Pin 

Create  Update  Void 

Ea 
en | er | 

Me 

| meee | ee 
ceXen 
eae  | ee | TA 

Table  18:  Electronic  medical  records  system  conceptual  model 

The  clinical  objects  in this  conceptual  model  are: 

Patients  (diagnosis  and  demographic  details); 

Medical  record  (operations,  prescriptions,  lab tests,  vitals,  etc.);  and 

Treatment  plan (what needs  to happen  next). 

Secondary  operational  objects  include: 

Appointments  (for the patient  and  doctors); 

Tasks  (to be done  for the patient’s  care); 

Messages  (about  a patient  between  clinicians,  or  directly with  the patient);  and 

People  (doctors,  nurses,  technicians,  social  workers  and clerical  staff). 

Let’s  Follow  the  Bouncing Appointment  Object 

The  scheduling  of appointments  drives  the  execution  of the  treatment  plan.  Scheduling  is 
owned  by the  clerical  persona,  but  a  doctor  or  nurse  could  do  it if they had  to.  The  clerical 
users  spend  the  majority  of their  time  in different  screen  archetypes  than  the  doctor.  Their 
role  is coordination,  not  hands-on  treatment.  For  patient  privacy  reasons,  there  are  also 
EMR  screens  they don’t  have  access  to. 

VISUALIZATION 

131 

For  the  clerical  staff,  creating  an  appointment  requires  a  match  of many  attributes 
for  availability  of  patients,  rooms,  equipment  and  care  team  members.  For  the  doctor, 
a patient  appointment  is one  of many  events  in  their  busy  schedule  that  will  also  include 
administrative  meetings,  consultations  with  other  doctors  and personal  obligations. 

To  support  the  doctor’s  role,  the  appointment  object  visualization  contains  medical 
attributes.  This  may  not  seem  obvious  at  first.  Doctors  can  see  as  many  as  30  patients  per 
day. Placing medical  information  inside  the appointment  card widget allows  them to quickly 
refresh  on  the  patient  case  before  walking  into  the  exam  room.  They  don’t  have  to  look  at 
multiple  screens  on  their  phone when  running  down  the hall  to the  next  patient  encounter. 
The  appointment  card  contains  the  summary  information  for the  diagnosis  and  treatment 
Status  attributes. 

As  I’m  sure  you  have  deduced  by now,  the  appointment  object  must  function  well  in 

many  different  system  contexts.  To  be effective,  its local  actions  can’t  be the  same  in every 

context. 

The  FIGURE  45  screen  sequence  illustrates  the  consistent  yet  dynamic  behavior  of the 

“appointment”  object  in  different  EMR  contexts.  FYI,  in  case  you  were  concerned,  all  the 

data  shown  is fake.  There  are  no  HIPAA  violations  to be found  in this  book. 

FIGURE  45A  is  the  doctor’s  home  screen.  It  utilizes  the  heterogeneous  swim  lane 

archetype  where  different  object  types  are  organized  in  vertical  columns.  You  have  seen 

this  screen  before.  Typically,  the  columns  would  be full  of cards,  as  was  shown  previously 

in  FIGURE  39B  when  we  covered  the  basics  of the  swim  lane  archetype.  Most  cards  have  a 
patient  context  which  is indicated  with  the photo  or  avatar.  In this  example,  the  number  of 
cards  has  been  reduced  to a minimum  for clarity. 

132 

UX  MAGIC 

Card  widget  in swim 
lane—collapsed  state 

Appointment  card  has 
explicit  patient  (Object) 
context 

Swim  Lane  Archetype 

Figure  45a:  The  doctor’s  landing  page 

The  design  language  for  this  EMR  uses  a  card  widget  to  represent  the  identity  and 

summary  attributes  of  each  object  type.  In  this  simplified  screenshot,  only  two  objects 

are  shown—an  appointment  card  on  the  left  and  a  task  card  on  the  right.  A click  on  the 

appointment  card  expands  its visualization  as  shown  in FIGURE  45B.  Every  card  has  several 

sizes  in this  design  language  and  shows  more  detail  as  it is expanded. 

VISUALIZATION 

133 

$s All my  patients 

sr  02° 

a  © 

1 APPOINTMENT 

qi 

o 

© 15:00 

OLAS  RESETS 
y 

- 

a 

x¥ 

; 

NOTE 

Click  to  expand  widget  for 
details 

+  TADS 

' 

&% 

Gj Pavent  Reterral 

Flawed 

Local  action  menu 

Swim  Lane  Archetype 

Figure  45b:  Appointment  object  card  expanded  showing  patient  medical  attributes 

When  expanded,  the  appointment  card  shows  two  sets  of object  attributes.  In the upper 

portion  of the  card  are  the  schedule  attributes  of time,  location  and  appointment  type,  in 

this  case  just  a  routine  consultation  with  the  doctor.  The  lower  half  of the  card  contains 

medical  record  attributes  to  quickly  refresh  the  doctor’s  knowledge  of the  case.  If the  card 

was  for the  doctor’s  after-work  tennis  match,  it would  not  contain  any clinical  content  and 

would  be much  smaller. 

134 

UX  MAGIC 

Local  actions  assume 
patient  object  context  but 
can  be over-ridden  in dialog 

Figure  45c:  Local  actions  from  grammar  in  context  menu 

A general  design  language  rule  in this  system  is that  every  object  card has  a local  action 

menu  behavior  that  implicitly  inserts  the  current  patient’s  name  from  that  card  into  any 

task  or  message  dialog  box  that  opens  from  that  menu.  The  doctor  can  explicitly  override 

this  attribute  transfer  behavior,  but that  rarely happens  in practice. 

Clicking  on  the  Create  Task  local  menu  action  displays  the  standard  create  task  dialog 

that  is  acommon  component  accessible  everywhere  in the  system.  If the  complete  patient 

history  is required,  the  doctor  can  click  on  the patient  photo  and will  navigate  to the  screen 

in FIGURE  45D. 

The  full  patient  medical  record  and  treatment  plan  are  contained  in the  Patient  Chart 
screen.  The  patient  chart  is  a  concept  that  predates  digital  systems.  Readers  old  enough 
to  remember  this  time  will  recall  massive  filing  rooms  full  of  paper  folders  containing 
handwritten  doctor’s  notes,  orders  and  faxes  of  lab  results.  The  first  tab  in  the  Patient 
Chart  window  (FIGURE  45D)  uses  the  Portal  archetype.  Doctors  and  nurses  often  don’t  have 
the  same  information  needs  when  looking  at  a  patient  overview,  so  this  screen  can  be 
personalized  by each  user.  Across  the  chart  window  tabs,  a wide  range  of archetypes  are 
used. 

VISUALIZATION 

135 

& Josephine  Baker 

Deagnosus 

DocurTvent 

\  Radrotherapy  treatment 

&  Lab  results 

* 
ee Creatinine 

4 

|  Appointments 

©  16:00 

Portal  Archetype 

Bockes 

Next  upcoming  appointment 
summary  in widget 

Figure  45d:  The  medical  record  “chart.”  Portal  archetype  used  for summary  screen 

In the  portal  archetype  screen  shown  above,  we  see  a new  location  and  context  for the 

appointment  object  card.  It is displayed  in a frame  containing  the  upcoming  appointments 

for  that  specific  patient.  This  information  is  relevant  to  all  members  of  the  care  team 

regardless  of  whether  they  are  participating  in  the  appointment  or  not.  The  expanded 

appointment  card  visualization  in this  context  can  be smaller.  It only needs  to visualize  the 

schedule  attributes  because  the  entire  screen  is patient-specific.  The  diagnosis  summary 

that  was  in this  card  in the  landing  screen  is now  shown  prominently  in the  header  region 

of the semantic  grid. A large patient  photo  is in the header  and  therefore  does  not  need  to be 
repeated  in every  appointment  card,  thereby  saving  space  and  preventing  visual  clutter  in 
the appointment  frame  region. 

The  clerical  staff  role  focuses  on  coordinating  many  patients,  many  doctors  and  many 
treatment  rooms  as  well  as  equipment  availability.  For  the  clerk  role,  the  most  productive 
and  frequently  used  archetype  is the  calendar.  As  FIGURE  45E  shows,  the  clerk  will  see  the 
same  appointment  card  widget  used  in the  other  archetypes.  However,  in this  context  the 
local  action  menu  contains  the  ability  to  cancel  or  copy  an  appointment.  In  the  swim  lane 
archetype,  the local  action  menu  did not  contain  these  options. 

136 

UX  MAGIC 

Dey 

Work  Week 

Week 
— 

Month 

Tue  20/01 

Calendar  Archetype 

Local  action  menu  context 
assumes  Appointment  object 

Boumrt 

: 

Figure  45e:  Local  actions  are  specific  to  the  calendar  archetype  context 

The  front  desk  utilizes  the  calendar  archetype  to  concurrently  manage  many  different 

patient  appointments  for  a team  of doctors.  In real  life,  every  cell  in the  calendar  would  be 

full.  Care  team  members  also  have  access  to the  calendar  screen  but  use  it differently.  They 

can  filter  it to  only the  appointments  they  need  to  participate  in.  They  can  also  query  the 

calendar  for all upcoming  or  completed  appointments  for a specific  patient.  The  clinician’s 

calendar  usage  is mostly  exploratory  in nature.  The  clerical  front  desk usage  is operational. 

That  ends  our  journey  following  the  appointment  object  through  the  EMR  system.  It is 

materialized  in a few more  archetypes  and contexts  in this  EMR  system,  but  I think we  have 

seen  enough  for you to get the big picture  regarding  cross-archetype  object  consistency. 

Now  Let’s  Follow  the Void  Action... 

We will now  trace  an  action  to see  how the design language  rules  specify its behavior  across 
different  contexts  and archetypes.  The  FIGURE  46  screen  sequence  follows  the  “void”  action. 
But  first,  here’s  a  quick  explanation  of what  this  action  does.  Data  is never  deleted  in  an 
EMR.  If mistakes  are  made,  they are  marked  as  “void”  and  remain  hidden  unless  needed  for 
forensic  investigation.  This  is an  industry  standard  and legal requirement. 

FIGURE  46A shows the Diagnosis  screen  found  in the patient chart window.  The check box 
control  in the toolbar widget sets the visibility of voided  data.  In this screen,  it is not checked. 

VISUALIZATION 

137 

Look carefully at the header  region. You  don’t need to bea  doctor  to see  the potential  medical 
error.  The header  diagnosis  summary  attribute  shows  a female  patient with  prostate  cancer. 
Assuming  this  is erroneous  might be dangerous.  If gender reassignment  surgery  took place, 
it could  be  correct.  However,  for  our  IxD  lesson  we  will  consider  this  a  medical  error  in 
Erna’s  chart. 

The  diagnosis  details  are  contained  in  a  card  widget  in the  canvas  area  of the  screen. 
There  can  be more  than  one  diagnosis  per  patient,  so  having  two  cards  is not  a problem.  A 
diagnosis  can  also be secondary,  so  there  could be a hierarchy  of cards  with  connecting  lines 
between  them  as well.  Clicking  on  the card  local menu  displays  the void  diagnosis  action. 

Void  action—removes  mistake. 
Data  is never  “deleted”  in an 

EMR  for forensic  reasons. 

Canvas  Archetype  Page 

Figure  46a:  Diagnosis  screen  with  erroneous  data,  local  menu  open 

Once  the void  action  is invoked,  it is irreversible.  The  action  will  no  longer be available 
on  that card’s  local menu.  The industry  graphic  design  standard  is to use  the strike-through 
style  of text  for  voided  data  as  shown  in  FIGURE  46B.  In  FIGURE  46B  below,  the  “Include 
voided”  control  in the toolbar  widget  is checked  (i.e.,  On).  Therefore,  the  visually  modified 
erroneous  card  is on  display in the canvas  area. 

138 

UX  MAGIC 

- 
Erna  McDougall 

, 

966 

(57) 

Female 

traductal  Carc 
wage 

UNENEN 

Te iF 

(  unapectied  breast 

+  New for 

Erma 

Summary 
Active  Yl 

Diagnosis 
——— 

re Bis hate pat ro) 

Journal  Notes 

Document 
B  include  voided View control  checked 

Forms 

Reviews 

PatientHealth 

Treatment 

imaging 

CarePulse 

Survivorship  Demo  =f: > 

aia ys 

intraductal  carcinoma  in  situ  of 
unspecified  breast 

Strikeout  visualization 
for void  data 

Canvas  Archetype  Page 

Figure  46b:  Voided  card  with  strikeout  presentation  shown  in canvas  area 

Once  the  check  box  is unselected,  the  erroneous  card  is no  longer  visible  as  shown  in 

FIGURE  46C. 

& eEMna  McDougall 

( 

2 

ann 

(iden 

+  New 

for 

£ 

Summary 

Active 

¥ 

Diagnosis 
aeveneerermemnanne 
v 
All 

Documents 

JoumalNotes 

Forms 

Reviews 

Patient  Healt 

Treatment 

imaging 

CarePulse 

Survivorship  Demo 

include  voided =  View control  not  checked 

intraductal  carcinoma  in situ of 
unspecified  breast 

tage 

Unknow? 

taff  Era 

Voided  Diagnosis  card  widget 
removed  from  canvas 

Canvas  Archetype  Page 

Figure  46c:  Voided  card  removed  from  canvas,  control  is unchecked 

The  void  action  can  be applied  at the  global  level  to the  entire  diagnosis  or  at the  local 
level  to  a  specific  diagnosis  detail.  In  FiGuRE  46D,  the  same  “Include  voided”  check  box 

VISUALIZATION 

139 

component  can  be seen  in the content  panel  for staging  the tumor.  There  is also  a blue  local 
action  link  to void  just the  stage  data,  not  the whole  card.  You  can  edit  freely  until  the  Save 
button  at  the  bottom  of the  panel  is clicked.  There  can  be  dozens  of diagnosis  attributes 
in the  expanded  card.  It is possible  to  misread  a pathology  report  and  make  a small  error. 
Therefore,  the void action  has to be strategically  available  in many  places  in the information 
hierarchy.  Most  senior  doctors  assign  this  data  entry  task  to  interns.  They  hate  to  do  it 
themselves.  Eventually,  it will be done  by AI reading the pathology  reports  and only require 
the doctor  to quickly approve  the attribute  value  settings. 

et aductal Carcevorsa  a  wits of urapectted  breast 

Definition 

Stage  Uninnown  - 30  Jan  2019 

~ > seein 

; 

Two-level 
ne; 
embedded  *~”" 
inside  card 
widget 

w 

Void  action  can  be applied  to 
individual  attributes  at a detailed 
level  within  the  diagnosis 

| 

| 

——  Side  note:  Click  to expand  card 

“implicit  action”  behavior  is identical 
to  appointment  card  widget 

Cesta  metastases  Getected  by  Chrecas and radeographac  means  CM)  andor 
Pestalogycaly  proven  metatteses  larger  than  0  7 men  (pi 

Save  =  Cancel 

Figure  46d:  Void  action  applied  at the  individual  attribute  level  of  the  diagnosis 

Now,  I want  to  share  a  conceptual  model  inconsistency.  This  is  an  important  lesson, 
so  bear  with  me.  I admitted  earlier  that  no  CM  is perfect  and  mapping  exceptions  occur 
occasionally.  For  truth  in  advertising,  I am  exposing a real-life  intentional  inconsistency 
and take  full responsibility  for it.  I would  not  do it differently  in hindsight. 

The  diagnosis  card  widget  looks  and  behaves  similarly  to  the  other  object  cards  in 
this  EMR.  However,  the  diagnosis  is  not  an  object  in  the  CM.  You  won’t  find  it listed  in 
TABLE  18.  Technically,  the  diagnosis  is  a patient  attribute.  Yet  the  exception  was  made  to 
visualize  the  diagnosis  as  if it were  an  object.  The  combination  of a  canvas  archetype  (a 
partial  tool  and  canvas  pattern)  and  the  card  widget  together  communicate  “object.”  This 
pattern  combination  leverages  user  expectations  set  elsewhere  in the  system.  So, yes,  it is 
inconsistent  to  represent  an  attribute  category  with  a card  widget  in this  design  language. 

140 

UX  MAGIC 

Fortunately,  during  usability  testing,  users  had  no  issues  with  this  attribute-object  duality 
flip in one  screen  only. Their  behavioral  expectation  for the widget  was  met,  they had  prior 
knowledge  of what  defines  a  diagnosis  from  years  of medical  training,  and  they  did  not 
dwell  on  it any further. 

Let’s  wrap  up this  case  study by examining  one  more  event  in the life of the void  action. 
Our  final  context  can  be found  in the Journal  Notes  screen  in  FIGURE  46E  below.  This  screen 
uses  a simple  feed  widget  to log clinical  staff notes.  This  screen  is not  sophisticated  enough 
to declare  it a social  archetype.  It is basically one widget in the center holding chronologically 

organized  clinical  comments  with  the  most  recent  on  top.  Doctors  and  nurses  add  and 

edit  notes  to  keep  an  unstructured  commentary  regarding  patient  progress.  If  a  note 

is determined  to  be  in  error,  it can  be  voided  with  the  same  behaviors  and  visualization 

demonstrated  in the previous  screens. 

Erns  AA 

Tia 

Vick 

\ 

Jal! 

Summary 

ag 

Journal  Notes 

Same  action  design  pattern 

Adar  Elks 

Saban His, 

Lath  ect 

Strikeout  visualization 
for void  data 

Local  action  menu  disabled  rule 

Feed  Widget 

Figure  46e:  Standard  design  language  for void  action  applied  in the  Journal  Notes  screen 

You  can  put away your  virtual  camera  and  clipboard  now.  This  ends  our  day-in-the-life 

ride-along  with  the void  action  and the appointment  object. 

Follow-Along  UR  Debrief 
This micro-case  study containing just one  object and one  action  demonstrates  the degree of 
precision  required  for design  language  rule  specification.  Creating  a complete  specification 
for alarge-scale  system,  as previouslynoted,  isa unique UX specialization.  In fact, companies 

VISUALIZATION 

141 

that maintain  comprehensive  design  languages  usually have  an  entire  team  dedicated  to it. 
While  that  seems  expensive,  the return  on  investment  is always high. Savings  are  generated 
throughout  the  product  lifecycle,  and  satisfied  users  buy more  product.  It even  increases 
intangibles  such  as  corporate  brand  value. 

Using  annotated  screenshots  to  illustrate  a  design  language  is inherently  inadequate, 
but  I did  the  best  I could  with  this  static  media.  IxD  specification  best  practice  includes 
clickable  prototypes  and  animations  to  capture  the  exact  dynamics  and  rules.  And...  of 
course,  the more  you can  embody these  rules, behaviors  and visual  patterns  in code libraries 
for developers,  the less  effort  the UX team  will  need  to expend  on  quality control  during the 
execution  stage. 

Recipe  Step 4—Choose  the  UX Architecture 

UX  Architecture 

i 

xD Language 

8 

Among  the  many  definitions  of the  word  “architecture”  found  in  the  Merriam-Webster 
dictionary,  my favorite  is “a unifying or coherent form or structure.”  In IxD practice,  that unifying 
structure  is a  navigation  model  connecting  the  archetypes  (working  screens)  together  into 
a complete  system.  To  see  these  top-level  design  patterns,  we  need  to zoom  out  and  look  at 
them  schematically. 

Metaphorically,  a UX  architecture  is the  transportation  master  plan  that  connects  the 
individual  buildings  you  constructed  with  the lower  four pattern  levels.  So, it is now  time  to 
pivot our  focus  to the design  of the roads  and not  the destinations. 

Technically,  the UX architecture  defines: 

- 

- 

The  relationship  between  screens  (e.g., parents,  peers  or children). 

The navigation  paths between  the object  archetype  screens. 

142 

UX  MAGIC 

A  single  system  may  utilize  more  than  one  UX  architecture.  For  example,  the  same 
company  may  use  a  simple  UX  architecture  for  its  consumer-facing  experiences  and  a 
more  elaborate  one  for its business-to-business  (B2B)  partner  experience.  The  same  family 
of  components,  widgets,  archetypes  and  language  rules  can  be  applicable  in  any  UX 
architecture. 

From  a macro-perspective,  UX architectures  fall into  two  computational  classes: 

- 

- 

Deterministic—navigation  is sequential  (has a predefined  user  goal) 

Indeterminate—navigation  is  freeform  (ad  hoc  movement  toward a flexible  user 

goal) 

Deterministic  consumer  product  examples  can  be  found  in  tax  preparation  software 
and  the  websites  used  to  purchase  plane  tickets  or  rent  cars.  Other  UX  flows  that  are 

deterministic  include  creating  a user  profile  or  installing  a new  product.  A series  of discrete 

steps  must  be followed  to  complete  the  task  in each  of these  use  cases.  Navigation  will  be 

linear,  and the functional  requirements  will  define  data  (attribute)  dependencies  in advance. 

To  summarize,  in a  deterministic  UX  architecture  the  task  steps  are  known  in  advance— 

including  any  side  branches—and  the  “definition  of done”  is clear.  You  can  safely  assign  a 

small  deterministic  UX design  specification  to your  summer  intern. 

There  can  be many  deterministic  sequences  within  a single  service.  The  consumer  side 

of a social network  service  such  as  LinkedIn  has at least three  separate  deterministic  goals— 

staying  current  with  your  industry,  reaching  out  to  long-lost  colleagues  and  looking  for  a 
job. Each  of these  deterministic  sequences  can  utilize  different  archetypes  and  consistently 
coexist  within  one  system.  Most  digital broker  services  (e.g., Airbnb)  use  a small  number  of 
deterministic  flows  to either  post or  search  user-generated  content. 

Products  that  use  an  indeterminate  UX  architecture  include  creative  tools  such  as 
word  processors,  drawing  programs,  code  IDEs  and  music  composition  workstations.  In an 
indeterminate  UX architecture,  the product  designer  only has a loose  understanding  of how 
it will be used  and what  it will be used  to create.  In designing  a word  processor  (which  I have 
done),  the  output  could  be  a  letter  to  your  mother  or  a  legal  brief  for  the  Supreme  Court. 
The  generation  of  these  two  artifacts  does  not  follow  the  same  experience  and  feature 
utilization  path. 

The  IxD  for  this  class  of tool  needs  to  be very  flexible.  It must  support  a  plurality  of 
freeform  navigation  paths  as  well  as  end  user  personalization.  The  experience  navigation 
must  adapt to the user’s  work habits,  not the other way around.  These  kinds  of tools  are very 

VISUALIZATION 

143 

hard  to design  and take  a long time.  If your  summer  intern  must  participate,  assign  them  to 
recruiting  subjects  for the usability  studies  or  creating  the  icons.  This  class  of product  is for 
senior  designers  only. 

Archetype-to-Architecture  Mapping 

The  funnel  archetype  implements  a  deterministic  navigation  sequence  by definition.  It 
can’t  be deployed  in any other  fashion. 

Four  screen  archetypes  are  applicable  only within  the  indeterminate  UX  architecture. 

These  are  the following: 

Tool  & Canvas 

Workspace 

Portal 

Swim  lane  (with  heterogenous  objects) 

The  remaining  archetypes  are  applicable  to  both  UX  architecture  classes.  To  refresh 

your memory,  they would  be these: 

Menu 

Catalog 

Desktop 

Social 

Detail  +  Content 

Dashboard 

Swim  Lane  (homogenous  object  case) 

Report 

Calendar 

The 5 UX Architecture  Navigation  Patterns 
Users  internalize  the  UX  architecture  as  they  drive  through  it.  Some  archetypes  like  the 
Catalog,  Menu  and  Calendar,  when  used  as  the  landing  screen,  provide  obvious  visual  clues 
regarding  the  UX  architecture’s  structure.  A two-level  tab  enterprise  application  is pre- 
announcing  the  module’s  hierarchy  of screens.  But  with  a portal  archetype  as  the  landing 
page,  you can’t make a similar  inference. 

144 

UX  MAGIC 

The  most  common  UX  architecture  patterns  used  in both  large  and  small  systems  are 

these: 

1. 

Sequential 

2.  Hierarchical 

3.  Hub  & Spoke 

4.  Matrix 

5.  Network 

These  architecture  patterns  are  schematically  illustrated  in TABLE  19, which  also contains 
a summary  of their performance  and usability  characteristics  in eight different  dimensions. 
Each  box  represents  a  screen  in the  diagram  of a  given  architecture.  The  connecting  lines 

indicate  possible  inter-screen  navigation  paths  over  time. 

oi  hoear  aie 

*o.. 
| 

CL 
C LI  LJ 

es 

t+  HHH} 

, er 

\ 

| l" 
Matrix 

Location  awareness 

Sequential 

Hierarchical 

Hub  & Spoke 

Satisfaction 

Med-High 

Med-High 

Low-Med 

Medium 

Table  19:  The  shape  and  characteristics  of the  common  UX  architectures 

Pros  and  Cons 

Each  UX  architecture  has  advantages  and  disadvantages.  The  human  factors  engineering 
dimensions  of performance  and  usability  provide  a generic  lens  with  which  to  evaluate  the 
suitability  of these  architectures.  However,  their  strengths  and  weaknesses  can  only  be 
compared  at a very generic  level  independent  of use  case  and software  domain  knowledge  as 
shown  in TABLE  19. 

VISUALIZATION 

145 

The  specific  HF dimensions  used  in TABLE  19  are  defined  as  follows: 

* 

- 

- 

* 

Learnability  refers  to the time  and  effort  required  to achieve  basic  proficiency. 
Effectiveness  is the measure  of successful  task completion  rate. 

Efficiency  is measured  by time-on-task. 

Satisfaction  is a subjective  measure  usually  evaluated  with  questionnaires  or simple 
rating scales. 

The  ISO9241  standard  specifies  the  precise  definition  and  metrics  for  these  usability 

measures. 

Display  Size  Matters 

Display  size  constrains  the viability  of the UX architecture.  On small  display  devices,  the 

sequential,  hierarchical  and  hub  & spoke  architectures  are  the  most  frequently  employed. 

On  phones,  tablets  and  wearables,  every  screen  takes  the  full  display  surface  for  its  own 

content.  Mobile  screens  are  simply  not  big  enough  to  allocate  space  for  the  contextual 

markers  needed  in the network  and matrix  models  to make  sure  the user  does  not  get lost  in 

the forest. 

Big  desktop  displays  and  professional  usage  characterize  the  enterprise  and  medical 

software  usage  environments.  For  these  applications,  the  hub  &  spoke  and  network 

architectures  are  often  deployed  because  of  their  flexibility  in  supporting  freeform 

navigation.  The  matrix  architecture  can  be  found  in  media  websites  where  unstructured 

browsing  with  a minimum  of clicks  is the desired  navigational  behavior. 

How  Do!  Choose? 

When  to  use  each  architecture  is  also  a  difficult  question  to  answer  without  reference  to 
product,  personas  and  industry  specifics.  General  guidelines  for  architecture  selection  are 
cautiously  offered  in TABLE  20. 

Type 

Sequential 

Short  highly structured  deterministic  tasks 

Appropriateness 

Infrequent  or  novice  users 

Guidance  needed 

Hierarchical 

Hierarchy  in content 

Independent  deterministic  tasks 

Efficiency  and  flexibility  not  essential 

Location  awareness  critical 

146 

Type 

Hub  & Spoke 

UX  MAGIC 

Appropriateness 

Many  parameters  and  actions  per task 
Primary  focus  on  one  task  with  sub-tasks  required  for completion 
Many  possible  start  and  end  points 

Few  dependencies 

Flexibility  required 

Parallel  workflows  with  no  defined  order  or  priority 

No specific  start  or  end  point 

Maximum  flexibility  and  control 

Indeterminant  parallel  workflow  and  task variations 

Context  changes  task  meaning 

Table  20:  UX  architecture  selection  guidelines 

In  theory,  professional  users  in  complex  software  domains  will  trade  off  learnability 

cost  for  the  efficiency  gains  provided  by the  combination  of freeform  navigation  and  end 

user  personalization.  In  practice,  I am  not  convinced  learnability  has  to  be  lower  with 

freeform  navigation.  HCI  studies  evaluating  these  measures  only report  on  the  quality  of a 

single  instance.  If they measure  a bad  implementation,  every  HF  metric  will be poor.  If they 

measure  an  excellent  implementation,  the opposite  will  likely be true. 

So,  I will  be  audacious  and  suggest  (without  running  the  hundreds  of  comparative 

studies  necessary  to  safely  generalize)  that  the  hub  &  spoke  or  matrix  or  network 

architectures  would  always  be  the  most  suitable  match  when  the  nature  of  the  work  is 

indeterminate.  I must  qualify  that  I only  stand  behind  this  prediction  provided  there  is a 

competent  conceptual  model  definition  in place,  and  it is effectively  visualized  through  the 
lower  four  pattern  levels.  Assuming  this  prior  condition  is met,  I would  further  postulate 
that  the  conceptual  model’s  ability  to minimize  cognitive  load  in advance  will  be the  major 
contributor  to  good  learnability.  The  navigational  characteristics  of the  architecture  itself 
will have  a much  smaller  influence,  positive  or negative. 

Do Your  Own  Analysis 

Providing generic assessments  of UX architecture  suitability like those shown in TABLES  19 and 
20  is risky.  It does  not  consider  a specific  use  case,  team  coding  skill  or  development  budget. 
For example,  the hierarchical  architecture  will generally be the least expensive  to implement 
when  programming  resources  are  scarce  and/or  contributing  teams  are  geographically 
dispersed.  It’s  easier  to  code  and  easier  to  manage  development,  yes—but  beware!  For  any 
sizable  system,  it will  almost  always  result  in more  screens  and  low-efficiency  navigation, 
both  software  personality  traits  that users  will hate.  So... to be totally transparent  regarding 

VISUALIZATION 

147 

my point  of view,  unless  the  use  case  is extremely  simple,  the  hierarchical  UX  architecture 
should  only be chosen  by paupers  or fools. 

I'll  provide  a  breakdown  of  the  architecture  patterns  in  the  following  section  in  the 
most  unbiased  way  I can.  However,  my dissection  of each  or  previously  expressed  opinions 
is  not  the  key  point.  The  important  take-away  is  that  you  should  make  your  own  UX 
architecture  suitability  assessment  based  on  local  conditions.  No book author  knows  your 
design  constraints  and  requirements  better  than  you  do.  Your  most  suitable  choice  will 
vary  by requirements  scope,  data  volume,  applicable  standards,  software  domain  and  user 
personas.  Use  the eight human  factors  engineering  measures  in TABLES  19  and  20 to scaffold 
your  own  analysis  process. 

A Real  Comparison  Case  Study 

Reviewing  architecture  samples  across  different  software  domains  and  systems  is  not 

educationally  effective.  The  diversity  of  content,  requirements  and  archetypes  utilized 

overshadows  the differences  between  the  architectural  patterns  themselves. 

Fortunately,  we  can  use  our  favorite  EMR  once  again  to  examine  three  architectures 

visualizing  the  same  functional  scope.  I will  walk  you  through  the  FIGURE  47  sequence  to 

illustrate  the  differences  and  assumptions.  In  these  diagrams,  you  may  notice  that  they 

do  not  use  the  identical  archetypes  in  the  landing  page  or  in  the  bespoke  modules.  This 

is intentional.  It is  a  result  of conceptual  grammar  refactoring  to  optimize  visualizations 

within  each  architecture.  During  the  ideation  stage  of  the  project,  when  considering 

alternative  architectures,  this  type  of grammar  iteration  and  reevaluation  is critical.  It can 

be done  on  paper  and very  early in the process. 

The  architecture-specific  grammar  variations  only  differed  in  the  pivot  of  objects 
and  attributes.  This  was  previously  discussed  under  the  duality  topic back  in the  Grammar 
chapter.  The  hierarchy  option  was  compressed  to  four  objects,  the  hub  &  spoke  worked 
better  with  six, and  the  network  also  had  six but not  the  exact  same  object  definitions.  The 
actions  were  exactly the same  for all variations,  thus  ensuring  an  identical  functional  scope 
for comparison. 

The  Hierarchical  Architecture  Is the  Most  Popular 
The  hierarchical  pattern  is probably  used  in fifty percent  or  more  of all  digital  artifacts.  A 
proposal  for its use  in the  EMR  system  is shown  in FIGURE  47A.  It is easy  to learn  but can  be 
inefficient  to  navigate  from  one  lower  leaf  to  another.  If the  user  needs  to  back  up  to  the 
top  level  all the  time  and  cannot  cross-navigate  the  lower  levels,  the  experience  becomes 

148 

UX  MAGIC 

burdensome.  It requires  a lot  of clicks  and  manual  context  management  to  maintain  task 
focus.  Cross  navigation  between  lower leaves  is possible,  but the context  that must be carried 
from  one  bottom  leaf  to  the  other  to  dynamically  support  a task  can’t  be explicitly  derived 
from  the  architecture.  If you link every  leaf to every  other  leaf, then  it just becomes  a poorly 
planned  instance  of  the  matrix  pattern  with  a  home  screen  archetype  communicating 

otherwise. 

The  hierarchical  architecture  typically  uses  either  a menu,  catalog  or  portal  archetype 

for  its  landing  page.  The  landing  page  will  contain  a summary  of the  high-priority  object 

instances  and  highlight  whatever  is new  or  needs  attention.  Leaving  the  landing  page  to 

perform  transactional  tasks  requires  explicit  navigation  down  to  the  applicable  child  leaf 

screen.  In this  EMR,  the maximum  number  of screen  levels  that was  deemed  acceptable  was 

three.  I would  also  suggest  that  three  is the  limit  as  a practical  guideline  for  any  use  of the 

hierarchical  UX  architecture  even  when  the  functional  scope  is small.  If you  refer  back  to 

FIGURE  1B  at the  beginning  of the  book,  the  legacy  system  this  UX  was  designed  to  replace 

went  as  deep as  eight levels  in some  places. 

Team 

List 

Active  O 

Sroese 

Seach 

Temptates 

News 

Recommend: 

Education 

Figure  47a:  Hierarchical  architecture  proposal 

The  hierarchical  UX  architecture  is most  effective  when  the  lower  branches  are  highly 
independent  in content  and  purpose.  It works  well  for  media  websites.  The  financial  page 
can  be cleanly  separated  from  the  sports  page.  Cross-branch  navigation  can  be handled  by 
hyperlinks  within  the  article  content  because  it will  always  go  to  an  independent  page.  It 
does  not  matter  where  you  navigate  from.  The  only context  needed  is the  link  name  itself. 
When  the  user  clicks  on  a new  top-level  tab  while  browsing,  it signals  a change  in mental 
focus. 

VISUALIZATION 

; 

149 

Hub & Spoke  Is for More  Than  FedEx  Package  Delivery 

The  concept  of hub  & spoke  systems  comes  from  the  field  of material  logistics  for moving 
items  in a supply  chain.  It was  popularized  by FedEx,  which  originally  moved  all package 
shipments  through  their hub  in Memphis,  Tennessee. 

A hub  & spoke  UX  architecture  proposal  for the  EMR  is diagrammed  in  FiGuRE  47B.  In 
professional  solutions,  the  hub  & spoke  typically  utilizes  a dashboard  or  portal  archetype 
for  its  landing  page.  In consumer  shopping  services,  the  landing  page  will  use  the  catalog 
archetype.  In  this  EMR  proposal,  the  dashboard  archetype  was  selected  to  visualize  the 

clinic’s  real-time  operation  and patient  flow.  The spokes  contain  screen  clusters  focused  on 

specific  operational  areas  or patient  treatment  steps. 

| 
| 

TT  | oases 

» 

Figure  47b:  Hub  and  Spoke  architecture  EMR  proposal 

Network  Maturity 
Networks  are  the mature  architectural  state  for most  technologies.  Consider  for  a moment 

150 

UX  MAGIC 

how you  get electricity  and  water,  listen  to music  and  communicate  remotely  with  people. 
Each  started  out  with  a localized  technology.  For  water,  the  well  was  drilled  in your  back 
yard.  As  reliability  increased  and  transmission  cost  dropped,  each  service  evolved  into  a 
network  delivery  configuration.  It could  be argued that  the same  will  eventually be true  for 
all software  applications.  We  are  not  quite there  yet, but  it could  happen  in my lifetime.  The 
cloud  certainly  accelerates  us  in that direction. 

In my opinion,  the network  UX architecture  is hardest  to design but if you  do it well  the 
benefits  are  huge for professional  users.  In this  architecture,  direct  navigation  is supported 

from any object to any other object type. There  can’t be many objects,  though,  or complexity 

starts  to  grow  exponentially.  Most  content  needs  to  be  represented  as  attributes  for  this 

architecture  to succeed. 

To  effectively  support  indeterminate  work  habits,  context  sharing  between  objects 

must  be automated.  There  should  never  be a navigation  sequence  where  the user  arrives  at 

an  object  archetype  screen  and  has  to  perform  a  redundant  search  to  reestablish  context. 

For  example,  if a  doctor  navigates  from  a  message  screen  where  a  patient  is  named  to 

— 

the  medical  chart  window,  that  chart  window  should  know  in  advance  which  patient’s  _ 

information  to display. 

Patient 

Fast  (ype =}  Paw  (poe)  Semen) 

__  2  ahi 

i 

a 

‘el 

Figure  47c:  Network  architecture  EMR  proposal 

Landing  page  archetype  candidates  for the  network  UX  architecture  include  the  swim 
lane,  social,  dashboard  and  portal.  FiGuRE  47¢  above  contains  a  social  archetype  landing 
screen. 

VISUALIZATION 

Akay 

That  ends  our  comparative  exploration  of the  same  functional  scope  sketched  out  in 
three  different  archetypes.  The  only sane  time  to  do this  kind  of comparative  architecture 
exploration  is  in  the  early  ideation  stage.  It  has  huge  implications  for  the  front-end 
engineering  team.  It is generally  not  economically  viable  to  change  UX  architecture  in the 
execution  stage. 

Matrix  (Is More  Than  a Cult  Movie  Name) 

FIGURE  47D  illustrates  how a matrix  UX architecture  was  used  for a customized  UX shell  (tool) 
specifically  for  nurses  to  quickly  track  large  numbers  of patients.  The  shell  implements  a 
navigation  scheme  with  two  independent  dimensions.  One  dimension  is the  patients,  and 

the  other  dimension  contains  three  high-frequency  patient  progress-tracking  screens.  We 

have  seen  these  screens  (and their  archetypes)  in prior examples. 

Navigation  dimension 1 

Menu  3a 

wo  ry  ic] 

a 

Panert Teneline 

Sumerary 

+ 

tev 

& 

—  —  am 
ey -eo-ea- 
i,  1.  —L. 

Navigation 

9 
es 
Q  - 
dimension 2 i @  ~ 
e 
® 

(e)  : 

12) 

fi 

e 

° 

~ 

= 

8 

= 

Master 
Object  List 

" 

- 

a 

i 

rch 

°  SD  ioe 
— 

5 

ater Z 
r 
salina 
by 

tenes 

3 

Navigation  dimensions  are  independent 

© Se 

Feed  Widget 

<—— 

| 

_ 
i= 
i  i 

e 

Bre  jeg 

Figure  47d:  The  matrix  UX  architecture  nurse  navigator  personalization 

The  use  of  the  same  widgets,  archetypes  and  design  language  within  the  matrix 
architecture  once  again  demonstrates  the  power  of  the  five  independent  design  pattern 
levels.  Carefully  respecting  the granularity  boundaries  of each  pattern  level  is what  enables 
them  to  easily  snap  together  like  Lego  without  increasing  complexity.  The  example  above 
in FIGURE  47D  came  after  the  core  UX  design  for the  EMR  was  finalized.  It was  the  result  of 
feedback  from  users  and  additional  nurse  persona  user  research. 

Multiple  Landing  Pages  per Architecture 
The  hub  &  spoke  and  network  UX  architectures  are  not  constrained  to  a  single  landing 

152 

UX  MAGIC 

page.  The  matrix  architecture  by definition  either  has  no  home  page  or  every  page  could  be 
considered  a possible home page depending on how end user  personalization  is implemented. 
Sophisticated  systems  for  professional  users  often  provide  user-selectable  home  page 
alternatives.  In the EMR case  study design,  there  are  three.  Two  of them  are  shown  in FIGURE 
4s,  the  swim  lane  archetype  and  the  social  archetype.  For  an  overview  of their  day  and 
pending tasks,  a doctor would  use  the swim  lane.  To focus  on a single patient,  they could  use 
the  social  archetype  to quickly  catch  up on  the patient’s  status  and  issues.  The  doctor  could 
go back  and  forth  between  these  different  pages  a hundred  times  a  day with  no  pain.  The 
menu  control  to  switch  between  archetype  views  is located  in the  upper-left  corner  of the 
screen.  You  can  see  the  menu  label  changes  when  the  doctor  is viewing  all patients  versus 
viewing  a specific  patient. 

Social  Archetype 

Figure  48:  Landing  pages  of swim  lane  and  social  alternate  archetypes 

The  only  difference  in the  actions  available  between  these  screen  archetypes  is  that 
the  messages  (object  from  TABLE  18) are  shown  explicitly  in the  social  archetype  layout.  In 
the  swim  lane  archetype,  the  doctor  must  access  their  messages  in the  inbox  screen.  The 
system-level  screen  header  has not been  included  in any of these  case  study screenshots.  As 
you would  expect,  the header  does  contain  the standard  inbox  icon  and behavior. 

Multi-Device  Systems 

The  architecture  examples  we  reviewed  assume a large  display  surface.  For  solutions 
that  include  wearables,  kiosks,  phones  and  small  tablets,  you  will  need  to  specify  a  UX 
architecture  for  each  device  category.  It might  not  be the  same  one  because,  as  previously 
noted,  display  size  introduces  architecture  and  archetype  constraints.  As  displays  get 

VISUALIZATION 

153 

smaller,  the hierarchical  architecture  tends  to dominate.  The hub  & spoke  architecture  with 
either  a  menu  or  feed  archetype  landing  page  also  works  well  on  phone  displays  but  not 
wearables. 

Most  large  professional  systems  treat  their  mobile  apps  like  a companion  tool,  so  they 
only  contain  a  subset  of  functional  scope.  The  frequent-by-many  tasks  defined  in  the 
desktop  UI  prioritization  matrix  could  be the  core  of this  subset.  Alternatively,  the  mobile 
version  can  have  its own  prioritization  matrix.  It really depends  on  the domain  and product 
scope. 

In  multi-device  IxD,  the  most  important  thing  is  to  use  the  same  grammar  across 
all  platforms.  Try  to  keep  the  widget  patterns  for  objects  the  same  if possible.  Adapt  or 
exchange  archetypes  where  needed  as  screen  size  dictates.  The  same  grammar  visualized 
with  different  widgets  or  archetypes  on  mobile  versus  desktop  will be much  more  learnable 

than a totally different  conceptual  model  for the mobile  version. 

Out-of-Application  Experience 

Your  UX  architecture  only applies  to the  screens  you  own.  Today,  that  rarely  represents  one 

hundred  percent  of the  total  customer  experience.  Most  solutions  today  include  “out-of- 

application”  touch  points  via  mobile  desktop  notifications,  email  or  companion  chatbots. 

Some  notification  interactions  will  be  read-only.  Others  will  be  actionable  by tapping  on 

embedded  links/buttons  or  using  voice  commands.  The  style  and  behavior  for  out-of- 

application  touchpoints  is  owned  by the  platform  OS  vendor.  You  will  be  subject  to  their 

design language.  It is not  optional.  They demand  consistency  and have the right to enforce  it. 

When  an  “out-of-app  experience”  is used  to  launch  back  into  the  main  application  (be 
it web,  desktop  or  mobile  app),  manual  navigation  through  the  UX  architecture  needs  to be 
minimized.  The  regular  launch  page  can  be bypassed,  and  the user can  automatically  arrive 
at the appropriate  detail  screen  primed  for immediate  action. 

If you  are  having  trouble  imagining  the general  case,  here  is a specific  medical  scenario 
to  stay  within  the  genre  of our  prior  case  study.  When a doctor  receives  a patient  email 
regarding  a  medication  side  effect,  the  doctor  immediately  needs  to  know  what  other 
medications  the  patient  is  taking.  If the  doctor  taps  on  this  email,  the  mobile  EMR  app 
should  launch  and automatically  open  on  the medications  (attribute)  screen  for that specific 
patient.  The  doctor  should  not  be  expected  to  manually  log  in,  manually  search  for  the 
patient  and  then  manually  navigate  in multiple  taps  to  the  screen  they need.  This  out-of- 
app  smart  action  deep-navigation  behavior  not  only  improves  usability;  it also  improves 
safety because  there  is no  chance  of landing  on  the wrong  patient with  the same  name. 

154 

UX  MAGIC 

The  optimal  behavior  described  for  smart  reentrant  navigation  is  independent  of UX 

architecture. 

End  User  Pattern  Personalization 
One  size  rarely  fits  all  in the  UX  world.  In  the  Grammar  chapter,  we  learned  about  manual 
and  automated  techniques  that  superimpose  end  user  personalization  on  top  of the  task- 
prioritization  matrix.  These  techniques,  in case  you  need  a reminder,  included  bookmarks, 
favorites  and  MRU  lists.  All  three  of these  techniques  are  applicable  at  the  UX  architecture 
level.  They can  all automate  both  inter-screen  and  intra-screen  navigation. 

Design  pattern  personalization  can  also  occur  at the widget  and  archetype  levels. 

Frequently  used  personalization  behaviors  include: 

1.  Content  personalization  (choosing  portal  frames); 

2.  Workspace  child  window  perspectives  (saved  for later  recall); 

Visibility  management  (hide-show  and  expand-collapse); 

Attribute  display  and reordering  (e.g., reconfiguring  a table  control); 

Saved  filter  settings;  and 

Th eee Save  queries. 

Archetype  Personalization 

Yahoo  pioneered  content  personalization  with  the  introduction  of the  portal  archetype  by 
letting  users  define  their  own  pages.  In  portal  pages,  users  could  select  from  predefined 
frames  for weather,  news,  sports  and  many  other  topics.  The  frames  updated  automatically 
at a frequency  coordinated  with  each  data  source. 

Enterprise  and  medical  products  also  provide  content  personalization.  They  do  so  for 
many  different  archetypes,  including  the  portal,  swim  lane,  dashboard,  workspace  and 
reports. 

FIGURE  49  below  shows  the  first  patient  chart  screen  from  our  favorite  EMR  case  study. 
This  screen  uses  the portal  archetype.  Clinical  users  prefer a role-based  subset  of content  on 
this  screen.  Clicking  on  the  standard  gear  icon  changes  the page  to  a ghosted  layout where 
the  user  can  add,  remove  and  position  content  frames.  Every  time  they  look  at  a  patient 
overview,  it will  default  to their personalized  layout. 

VISUALIZATION 

155 

Gear  icon  to 
personalize 

Add  Widget  action 

Figure  49:  End  user  personalization  of the  patient  chart  summary  screen 

A  variation  of  this  full-page  personalization  behavior  is  found  in  the  workspace 

archetype  for programming  IDEs  and  creative  applications.  In  it, users  are  allowed  to  save 

perspectives  of different  child  window  configurations.  The  main  behavioral  difference  is 

that  in the workspace  the  secondary  ghosted  view  is not  required.  Since  the  child  windows 

in  the  workspace  are  interactively  resizable,  their  current  position  and  content  type  are 

stored  implicitly  as  the saved  perspectives  settings.  There  is no  need  for an  abstract  view  to 

be explicitly  manipulated  to specify the saved  screen layout. 

Widget  Personalization 

Switching  between  predefined  widgets  is very  common  in  modern  interfaces.  FIGURE  50 

shows  the  same  people  objects  visualized  as a list or  as  cards.  Each  view has  its advantages 

and disadvantages  in terms  of browsing,  comparison,  selection  and action  proximity.  When 
the  UI  remembers  the  last  widget  utilized,  it is implementing  an  implicit  personalization 
behavior.  If the  user  has  to manually  define  the  default  view,  that  is considered  an  explicit 

-  personalization  behavior. 

156 

UX  MAGIC 

Same  objects  different  widgets 

List  View 

Card  View 

Figure  50:  Card  versus  list view  (different  widgets,  same  content) 

The  table  widget  in  most  GUI  libraries  comes  with  built-in  personalization  behavior. 

Users  can  typically  use  direct  manipulation  to: 

Hide  and show  table  columns. 

Change  column  order  (via drag and drop or through a property  sheet). 

Change  column  width. 

Each  table  column  represents  an  attribute  category  for the  objects  (rows)  shown  in the 

table.  In advanced  implementations,  users  can  create  multiple  column  filters  and  save  them 

for later  recall  in a personal  local menu  attached  to the table widget  itself or  its local  toolbar. 

Reality  Check—Who  Recognizes  UX Patterns? 

Actually,  the majority  of people  in today’s  digitally  dominant  world  do. 

Older  experienced  users  and  digital  natives  will  exhibit  the  pattern-recognition  and 
matching  skills  described  previously  in  the  introduction  to  look  at  a  screen  and  infer  its 
personality  and purpose—also,  to infer the mechanics  of the widgets  it contains. 

That  covers  approximately  5 of the  7.7 billion  people  on  planet  Earth.  We  owe a debt  of 
gratitude  to the global penetration  of smartphones  and the  Internet  for making things  this 
easy  for us  designers.  This  was  not  the  case  20 years  ago.  Even  So, we  still  see  screwups  and 
bad design  in new  products.  Fixing that is not  only the purpose  of this  chapter;  it is also  the 
mission  of the whole  book. 

VISUALIZATION 

157 

The  Other  2.7  Billion 

Of course,  a first-time  computer  user  cannot  map what  they see  on a screen  to a prior digital 
experience.  However,  their  cognitive  processing  of any  digital  artifact  will  still  be based  on 
natural  language.  Linguistically  associating physical-world  metaphors  to on-screen  actions 
and  objects  allows  them  to participate  ina human-to-computer  interaction. 

Language  is the basis  for human  conscious  thought,  independent  of computer  literacy 
level.  When  novices  are  taught  to  use  technology  through  in-person  training  or  video 
lessons,  the  instructor’s  explanations  are  articulated  through  natural  language.  These 
explanations  always  point  to  the  underlying  grammar  and  visual  semantics  that  organize 
the UX.  It will be filtered  through  the instructor’s  own  mental  model  and terminology,  but it 
will still be an  instance  of learning  a new  language  for the first-time  user. 

How  preliterate  children  develop  mental  models  is beyond  the  scope  of this  book.  It 

is  a  separate  topic  in  the  HCI  literature.  However,  most  children  attain  natural  language 

competence  with  basic  nouns  and  verbs  by the  age  of two.  Some  do this  as  early as  age  one, 

which  is about  the time  parents  seem  to start  purchasing  digital toys for them  in first-world 

countries. 

“Show  Me the  Money” 

That’s  a  signature  line  from  the  1996  movie  Jerry  Maguire  about  a  sports  agent  for  a 

dysfunctional  football  star.  It is applicable  here.  In theory,  only 65%  of the global population 

can  approach a new  digital  experience  with  some  degree  of prior  archetype  knowledge.  In 

practice,  99%  of the  current  participants  in  the  global  software  and  service  marketplace 

come  preloaded  with  these  pattern-recognition  expectations. 

The  Final  Word  on  Patterns 

I have  relied  on  many  widget  and  archetype  samples  from  the  EMR  case  study  throughout 
this  chapter.  I used  them  to  illustrate  the  concept  of design  language  rules.  Could  you  infer 
from  those  detailed  samples  which  UX  architecture  they actually  lived  inside  of in the  real 
system? 

1 don’t  think  so.  And...  that  is intentional.  It’s part of the Magic!  The  five  design  pattern 
levels  are  autonomous.  They will  remain  this  way  as  long as  you  respect  their  granularity 

boundaries. 

158 

UX  MAGIC 

This  yields  a huge benefit  in each  pattern  level’s  ability to: 

Scale; 

Extend  to other  use  cases; 

Nest  within  each  other  at any level; 

Provide  alternative  views  of the same  objects  and  attributes; 

Work  in any  design  language;  and 

Fit into  multiple  UX  architectures. 

This  degree  of modularity  and  interoperability  is not  found  in  any  other  IxD  pattern- 

based  approach.  I previously  claimed  that  you  would  find  that  the  UX  Magic  design  pattern 

approach  is “not another  UI style guide”. 

I rest  my case! 

VISUALIZATION 

159 

References 

1 

Tesler,  L. (2012) A personal  history  of modeless  text  editing  and  cut/copy/paste.  Interactions 
Magazine,  July-August  issue. 

Tidwell,  J. (2011) Designing  Interfaces:  Patterns for Effective  Interaction  Design. 

Neil, T. (2014) Mobile  Design  Pattern  Gallery:  UI Patterns for Smartphone Apps. 

Nudelman  G. (2013)  Android  Design  Patterns:  Interaction  Design  Solutions for Developers. 

Interaction  poe  Foundation  ates  UI  Pattern  Libraries  on  the  web  https://www. 

Wikipedia  (2019)  Responsive  Page  Design.  https://en.wikipedia.org/wiki/Responsive 

web_design 

Rosenberg,  D. (2019) MatchDog  Build  Your Portfolio  Project:  Grids  and Grammar,  Interaction 

Design  Foundation:  https://www.interaction-design.org/literature/article/matchdog- 

build-your-portfolio-project-grids-and-grammar 

Frost,  B. (2016) Atomic  Design. 

USA  Design  Patent  D409173  (issued  1993)  Use  of tabbed  style property  sheets  in dialog  boxes 

for GUI. 

10 

Nielsen,  J. (2017)  Flat UI Elements  Attract  Less Attention  and Cause  Uncertainty.  https://www. 

nngrou p.com/articles/flat-ui-less-attention-cause-uncertaint  y/. 

sal 

Bedson,  B.  (2000)  Fisheye  menus.  USIT  2000,  Proceedings  of  the  13th  annual  ACM 

symposium  on  User  Interface  software  and  technology. 

12, 

Sarkar  M.  &  Brown,  M.  (1994)  Graphic  fisheye  views.  Communications  of  the  ACM 

December  issue. 

Few,  S. (2013) Information  Dashboard  Design,  2nd  Edition. 

Few,  S. (2012)  Show  Me  the Numbers,  2nd  Edition. 

Few,  S. (2015)  SIGNAL,  Understanding  What  Matters  in a World  of Noise. 

Few,  S. (2009)  Now you see  it. 

Armitage,  J.  (2019)  Bringing  Numbers  to  Life.  https://www.interaction-design.org/ 
literature/book/bringing-numbers-to-life 

Alexander,  C. (1964)  Notes  on  the Synthesis  of Form. 
Alexander,  C. et al. (1977) A Pattern  Language:  Towns,  Buildings,  Construction. 

13 

14 

15 

16 

17 

18 

19 

20 

Alexander,  C. (1979)  The  Timeless  Way of Building. 

160 

UX  MAGIC 

21  Wikipedia  (2019) Doug Englebart.  https://en.wikipedia.org/wiki/Douglas  Engelbart. 
22  Rosenberg,  D. (2019)  MatchDog  Build  Your  Portfolio  Project:  Screen  Visualization  & Content, 
Interaction  Design  Foundation:  https://www.interaction-design.org/literature/article/ 
matchdog-build-your-portfolio-project-screen-visualization-content 

VISUALIZATION 

161 

Assuming you  have done  all the prep work  in the Grammar  chapter exercise  and completed 
your final semantic  grid design,  it is now  time  to start  the heavy lifting of choosing  your  UX 
architecture  and  designing  detailed  screens. 
Sketching  on  paper  is recommended  to start.  Using  digital  tools  too  early  leads  to tunnel 
vision  and  locking  in prematurely  to a particular  direction. 

Complete  instructions  are  found  on  the  IDF MatchDog  project  website22. 

The recommended  order is top-down  through  the pattern  levels.  You can  start  in the middle 
if you  wish  and  oscillate  between  levels  if you  prefer.  If you  go top-down,  the  steps  are  as 
follows: 

1.  Choose  your  UX architecture. 

* 

Hierarchical  wilt  be fine  particularly  if you  are  new  to the field. 

2.  Block  outa  site  map  for the  number  of pages  implied  in your  architecture. 

3.  Create  additional  semantic  grids for important  pages. 

4.  Choose  the archetypes  most  appropriate  for the  main  pages. 

« 

« 

Minor  pages  and  dialog  boxes  can  wait  until  later. 

Make  sure  you  know  where  all global  actions  will  reside. 

5.  Sketch  out the  most  important  pages’  details  with  sample  (imagined)  content  in all the 

widgets  to make  sure  everything  fits. 

6.  Add  local  toolbars  and  local  actions  to the widgets  in each  screen,  if needed. 

Iterate  and  refine  your  sketches.  Try different  variations  and  substitutions.  Keep  your  eye 
on  visualizing  the grammar  clearly and  consistently. 

Stop  when  you  think  you  have  the  entire  MVP  functional  scope  included  in  your  rough 
sketches. 

Don’t  start  building  an  interactive  prototype  yet.  We  need  to  journey  through  the  flow 
chapter  before  moving  to a higher degree  of interactive  behavior  and  fidelity. 

CHAPTER  6 

Flow 

Visualization 

Grammar 

Cinematography 

Early  in  my  career,  I designed  hardware  as  well  as  software.  When  you  are  designing  a 

residential  house  or  a  handheld  consumer  product,  the  X-,  Y-  and  Z-axes  in your  colorful 

perspective  drawings  represent  the geometry  of tangible  physical  space. 

IxD  is also  a 3-dimensional  design  discipline.  The  difference  is that  our  Z-axis  is time. 

The  embodiment  of time  as  a primary  design  dimension  differentiates  interaction  design 

from  the  disciplines  of industrial  design  and building  architecture. 

However,  we  are  not  unique  professionally  in  treating  time  as  a  primary  design 

dimension! 

Brenda  Laurel  in  her  insightful 

1991  book  Computers  as  Theatre: 

describes 
the  similarities  between  constructing  a  user  experience  and  making  a  movie. 
Cinematography  choreographs  movie  scenes  frame  by frame  over  time  to  deliver  a  story 
narrative.  Brenda  draws  the  parallel  to  UX  where  the  user  moves  through  a  sequence 
of  digital  screens.  Each  human-computer  interaction  dynamically  progresses  the 
storyline.  In  the  movie,  the  plot  outcome  is  predetermined.  Most  UXs  do  not  have  this 

FLOW 

163 

| use  the  word  primary  design  dimension  to  characterize  the  third  dimension  difference  in  IxD  versus 
industrial  design  and  architecture.  This  is because  a material  artifact  can  change  in behavior  during  usage  in 
both  time  and  space.  However,  as  a professional  focus,  in architecture  and  industrial  design  it is  a secondary 
consideration.  The  materialization  of the physical  form  itself  always  comes  first. 
A related  technical  difference  is that  software  by definition  has  no  material  form.  This  removes  many  of the 
constraints  on  its ability  to  morph  over  time.  Software  is not  subject  to the  laws  of gravity,  only the  laws  of 
engineering  economics,  which  constrain  all design  disciplines. 
For  example,  the  first  law  of engineering  economics  states  that  there  are  three  characteristics  to  every 
technical  solution: 

1. 

2. 

Fast 

Cheap 

3. 

Good 

You  can  only  have  two  of the  three.  Engineering,  like  design  and  life  in general,  is just  a continuous  tradeoff 
exercise.  You  can’t  have  it all in either  hardware  or software. 

deterministic  constraint  (nor do adventure  games).  A  digital  artifact  will  progress  through 

multiple  navigation  branches  and  convergence  points  based  on  logical  rules,  and  a  UX 

storyline  is not  limited  to a single outcome.  Most  digital  artifacts  can  fulfill  a plurality  of the 

user  goals,  each  with  a different  story ending. 

User  flows  are  the  IxD  artifact  we  create  to choreograph  digital  experiences  over  time. 

Metaphorically,  the  script  for  our  play is the  task  grammar,  the  actors  are  the  screens, 

and  the  theatrical  director  is the  flow  diagram.  Each  scene  in the  play concludes  when  the 

user  accomplishes  a goal.  But...  the  play itself  never  ends.  It just reinvents  itself  each  time 

the user  engages  with  it. 

Risk 

Each  layer  of  the  UX  framework  rests  on  the  decisions  made  in  the  underlying  layers. 
Without  optimal  flow  design,  good  decisions  at  the  grammar  and  visualization  layers  will 
be  compromised  and  complexity  will  increase.  When  users  get lost  in the  experience  flow 
(navigation),  it  is  more  damaging  from a usability  perspective  than  when  they  stumble 
interpreting  specific  screen  content. 

Proficiency  in user  flow choreography  is required  to graduate  from the IxD Jedi academy. 

Precision 
IxD flow design specifies  the logical paths by which  a user  steps through a task (or sub-task) 
toward  completion.  It also  specifies  constraints  imposed  along those  pathways. 

164 

UX  MAGIC 

For every  step within  a possible  pathway,  four high-level  elements  must  be specified: 

1.  Purpose  of the step 

2.  Datainputs  and  outputs 

3.  Navigation  pathways  (in and  out) 

4.  Behavior  rules 

For specification  completeness,  the flow  rules  must  contain  the following  detail: 

- 

- 

- 

- 

- 

How  objects  and actions  collaborate  to propel  the task forward. 

When  intime  options  for navigation  and  action  will be presented. 

Whythe  system  logic allows  or  disallows  certain  navigation  paths. 

Where  the user  lands  after  a rule  is triggered. 

What  happens  if the user  changes  their  mind  and wants  to go back? 

UX  designers  must  specify  these  details  to  operate  as  a  team  on  the  same  product  and 

platform.  Moreover,  software  developers  require  this  level  of detail  to  write  the  front-end 

code  as well  as  the  underlying  software  infrastructure  and APIs. 

Specifying  Temporal  Logic 

Many disciplines  utilize  flow design techniques.  Prominent  among  them  are  manufacturing, 

logistics  and  industrial  engineering.  The  underlying  need  these  professions  share  is  to 

choreograph  how  objects  and  their  states  (attributes)  transition  over  time  in  response  to 
actions  invoked  by either  human  actors  or  system  automation. 

The  most  popular  technique  to  specify  state-change  sequences  over  time  is  the 
flowchart  diagram.  While  the  use  of boxes  and  arrows  is  a  common  denominator,  each 
profession  adapts  the symbol  set  and notation  conventions  to their  own  needs. 

The  contemporary  practice  of IxD  flow  design  can  be traced  to  the  well-known  author 
and  designer  Jesse  James  Garrett.  In  the  early  days  of  the  Internet,  Jesse  defined  this 
approach  in his Visual  Vocabulary for Information  Architecture  and Interaction  Design  treatise?. 
The  theory  of  using  boxes  and  arrows  to  describe  screen-to-screen  Navigation  is 
commonly  understood  in  our  profession.  In  practice,  its  incorporation  within  UX  Magic 
fulfills  four objectives: 

FLOW 

165 

1.  Reestablish  this powerful  technique  in every  designer’s  daily toolbox; 
2.  Choreograph  and  articulate  the CM grammar  over  time; 

3.  Minimize  cognitive  load  as  the interface  becomes  temporally  dynamic;  and 
4.  Integrate  CM semantics  into  the  IxD  flowcharting  notation  scheme. 

A task was  defined  in the grammar  chapter  as  an  object-action  pair that  maps  to a user 
goal.  In  user  flow  design,  a  state  change  for  an  object  (e.g.,  document  status  change  from 
draft  to published)  is represented  in the conceptual  model  as  an  object attribute  value. 

Scope 

A large  system  will  require  many  cross-referenced  flow  diagrams.  A single  diagram  cannot 
effectively  communicate  the  entire  navigation  logic  of  a complex  solution.  Nor  would  any 

one  developer  need  to concern  themselves  with  such  a comprehensive  view. 

User  flow  diagrams  are  typically  scoped  to fit these: 

1.  Asub-step  of the  overall  task 

2.  The  complete  task (if not  too  large) 

3.  Areusable  experience  module 

For  example,  the  eCommerce  checkout  flow can  be considered  a reusable  module.  It can 

be invoked  at  almost  any  time  within  the  shopping  experience  as  long as  there  is one  item 

in the  cart.  The  one-item  logic  rule  is a  technical  constraint.  It would  be  inefficient  to  re- 

specify the checkout  flow in  a commerce  platform that presents  several  different  storefronts 
on  the internet.  Like  code,  the checkout  flow  experience  is reusable.  The  same  is true  for the 
account-creation,  profile-building  and  installation  flows.  Design  them  once  and share. 

Asample  user  flow diagram  is presented  in Figure  51  below.  The symbols,  their assembly 
principles  and  annotation  conventions  will  be explained  shortly.  For  now,  let’s  focus  on  the 
big picture. 

With  just a quick glance  at this  diagram,  several  important  observations  emerge: 

1. 

Screen  archetypes  are  not  identified  (may not  even  be chosen  yet). 

2.  Screen  widgets  and controls  are  not  depicted. 

3.  Screen  content  detail  is not  depicted. 

166 

UX  MAGIC 

Fine-grained  detail  is not  desirable  when  conceptualizing  user  flows.  Excess  detail  not 
only is an  intellectual  distraction  but also  reduces  creative  efficiency.  It also  makes  the flow 
diagram  more  expensive  to iterate  and maintain. 

Firefox  Accounts  User  Experience 

User  Flow  Diagram  & Mockups 

Figure  51:  Example  flow  for user  account  creation 

The  good  old  boxes-and-arrows  format  provides  sufficient  precision  for  user  flows. 

Our  goal is to choreograph  user  tasks  into  the fewest  possible  steps  (aka with  the minimum 

number  of screens).  This  requires  maintaining  our  focus  on  the  Z-axis  of time.  We  don’t 

need  to  care  right now  where  buttons  sit in the X and  Y axes  of each  screen.  Our  concern  at 

this  framework  layer  is with  the  transitions  between  the  screens  themselves  and  quickly 

evaluating  navigation  alternatives  for connecting  them. 

Flow  Is a Wicked  Problem... 

The  goal  of flow  design  is to  minimize  cognitive  complexity  as  the  user  task  unfolds  over 
time.  Achieving  this goal presents  the wicked  challenge  of simultaneously  trying to minimize  the 
number  of steps  while  keeping  individual  screen  complexity  at  a minimum.  There  is a delicate 
balance  point between  these  two  competing  objectives  as  illustrated  in FIGURE  53.  There  are 
harder  wicked  problems,  such  as  global poverty  and climatic  change,  but flow design  causes 
most  of us  more  lost  sleep because  we  deal with  it professionally  every  day. 

Iteration  is  required  to  identify  the  optimal  balance  point  between  spreading  an 
experience  over  several  screens  or  consolidating  the  task  into  a  single  long  page.  What’s 
more,  display size  and form  factor  introduce  significant  constraints.  A flow that could  fit in 

FLOW 

167 

To WireFlow  or  Not: That  Is the Question... 
Now  that  | have  explicitly  told  you  not  to include  fine-grain  details  within  user  flow  diagrams,  let me  be 
honest  and  acknowledge  that  in some  UX circles  (of which  | am  not  amember)  it is popular to do so.  This 
highly  detailed  UX diagram  technique  is called  a WireFlow?.  It is a UI specification  format  that  attempts 
to  replace  two  documents  with  one.  In theory,  that  sounds  smart.  In practice,  in my  opinion  it is not.  A 
WireFlow  diagram  attempts  to combine  the  annotation  capability  of a static  mockup  (wireframe)  with 
the connectivity  of a flowchart.  The  story of its Origin  is illustrated  in FIGURE  52. 

wen  eee 

i 

x 

Se 

WireFrame 

Flow  Chart 
Figure  52:  A WireFlow  combines  the  content  of a wireframe  and a flow  chart 

WireFlow 

This  degree  of detail  (down  to the  button  level  inside  the diagram)  is not  compatible  with  the granularity 
of  user  flow  definition  we  require.  UX  Magic  intentionally  separates  experience  semantics  from  UI 
construction  mechanics  at all framework  layers.  That  separation  of interests  is key to the  framework’s 
scalability.  We  are  not  going  to  backslide  on  that  foundational  pillar  in this  chapter  or  any  others  that 
follow. 

WireFlow  diagrams  are  expensive  to  construct  and  maintain  particularly  for  a  large  system.  One 

inherent  deficiency  is that  they  only  represent  action  logic  in the  form  of on-screen  UI  controls.  There 
can  be gestures,  keyboard  shortcuts  and  spoken  commands  that  drive  the  flow  forward  as  well.  These 
additional  inputs  would  need  to  be specified  in secondary  documentation,  anyway,  thus  removing  the 
claimed  advantage  of compressing  two  forms  of design  documentation  into  one. 

The advantage  that WireFlows  do have  is in helping the  broader  stakeholder  community  envision  the  big 
picture.  Don’t  expect  a CEO  to be able  to interpret  your  boxes  and  arrows. 

The big risk with  WireFlows  is utilizing them  too  early in the ideation  stage.  This  can  result  in prematurely 
locking  in structural  decisions  because  of the  high  cost  of maintaining  this  style  of UX  documentation. 
Then,  of  course,  once  implemented  in  code  it  becomes  even  more  expensive  to  keep  the  diagrams 
current  so  they can  serve  as  the  baseline  for the  next  version.  This  is because  nothing  is implemented 
exactly  as  UX specifies. 

Clickable  UX prototypes  are  more  effective  for both flow communication  and validation  with stakeholders 
and  usability subjects.  By clickable  prototypes,  | don’t  mean  simple  hotspot  wiring of static  high-fidelity 
mockups.  That  approach  can  never  economically  cover  sufficient  paths  and  flow  permutations.  | am 
referring  to the  kind  of prototypes  you  can  build  with  Axure,  Balsamig  and  other  interactive  tools  that 
support  conditional  branching  logic within  and  between  screens.  Some  UX  prototyping  tools  can  auto- 
generate  WireFlow-like  documentation.  And...  they can  do so  in a  more  complete  fashion  than  can  be 
drawn  and  maintained  by hand. 

168 

UX  MAGIC 

one  desktop  display  page  will  need  to  be  decomposed  into  a multi-screen  sequence  to  be 
usable  on  a phone. 

Figure  53:  Flow  design  tradeoff  between  screen  count  and  screen  size 

The  first  line  of attack  on  this  depth-versus-breadth  wicked  problem  is separating  the 

deterministic  cases  from  the  indeterminate  ones.  In  fact,  I would  say  that  the  deterministic 

case  does  not  truly merit  the  “wicked”  designation.  It is just a nasty  one. 

Deterministic  Cases... 

Deterministic  flows  can  be  constructed  with  a  linear  sequence  of  screens.  You  can  also 

construct  them  as  a single long page with  step-sections  differentiated  through visual  design 

and progressive  disclosure.  There  is no  one-size-fits-all  solution  even  for this  smaller  nasty 

case. 

The  calculus  you  can  use  for  a  depth-versus-breadth  tradeoff  analysis  within  a 

deterministic  user  flow depends  on  the following: 

Domain  risk 

Use  case 

Dependencies  between  steps 

Data  volume 

Screen  size 

In the  consumer  domain  the  cost  of errors  is low, while  in the  medical  domain  the  cost 
is high.  When  the  risk  is high,  or  the  cost  of undoing  the  interaction  result  is expensive, 
breadth  across  sequential  screens  is  generally  better  even  though  it can  be  less  efficient. 
By choosing  breadth,  at  each  step  there  is an  opportunity  to  confirm  and  check  the  data 

FLOW 

169 

entered.  Within  simpler  screens,  the user  is less  likely to overlook  or miss  key signals  in the 
content  that would  affect  their  decision  making. 

When  content  dependencies  exist  between  the  information  blocks,  breaking  the  flow 
across  multiple  screens  can  have  advantages.  If the  flow  contains  both  a  novice  path  and 
an  optional  advanced  path,  some  screens  may be excluded  from  the high-frequency  novice 
pathway.  The  complex  advanced  user  screens  can  often  be  hidden  if the  user  accepts  the 
default  values  in  a  previous  flow  step.  In  this  situation,  screen  serialization  can  result  in 
lower  complexity  and  fewer  screens  for  the  high frequency  by many  prioritization  category 
tasks. 

If you  take  the  depth  tradeoff  path  utilizing  a long page  design,  there  are  visualization 
mechanics  that  can  help  minimize  cognitive  load.  You  can  hide,  or  mark  as  inactive,  non- 

relevant  page  sections.  You  can  also  display  individual  steps  progressively  after  a  prior 

section  is completed.  However,  when  there  are  content  dependencies  within a single  page, 

avoid  dynamically  resetting  the  semantic  grid  as  the  user  progresses  down  the  page.  Any 

real-time  change  to the  semantic  grid requires  the user  to rescan  the page.  This  behavior  is 

not  only distracting  and  inefficient;  it increases  cognitive  load,  too,  because  the user  needs 

to mentally  reestablish  the  grammar-to-design-pattern  mapping. 

Indeterminate  Cases... 

Whenyou must managethe depth-versus-breadth  tradeoff in products with an indeterminate 

UX  architecture,  you  have  a truly wicked  challenge  ahead. 

The  best  practice  for  the  high-risk  use  cases  is to  rapidly  prototype a plurality  of flow 
sequences  at  low  fidelity  and  user  test  them.  Your  creative  intuition  regarding  the  optimal 
balance  point  on  depth-versus-breadth  tradeoffs  is  not  going  to  be a reliable  predictor 
of  success.  The  RITE‘  usability  testing  method—where  the  design  proposal  is  modified 
after  each  test  session  based  on  user  input—is  well  suited  to  assessing  indeterminate  flow 
alternatives.  However,  subject  selection  is critical.  Particularly  for  enterprise  and  medical 
applications,  only a seasoned  professional  (aka  a doctor  or  nurse)  can  offer  a valid  opinion 
on a given flow’s  suitability  to support  their  daily work habits. 

One  thing  that  can  be  categorically  stated  for  the  indeterminate  flow  cases  is that  the 
fewer  objects  the  better.  Reducing  the  number  of CM  objects  implies  there  will  be  fewer 
primary  screens  to  navigate  between.  If you  can’t  reduce  flow  complexity  to  an  acceptable 
level  in the network or matrix  UX architectures,  step back and iterate  at the lower framework 
levels.  Search  for objects  that  could  become  attributes,  thereby  simplifying  the  conceptual 
model.  This  could  change  the  calculus  from  which  simpler  user  flow  alternatives  might 

170 

emerge. 

UX  MAGIC 

Like  all  tough  situations,  sometimes  the  best  you  can  do  is  improve  the  condition 
but  not  cure  it.  The  most  frequently  used  screen  archetypes  in  the  indeterminate  UX 
architecture  are  the workspace,  the dashboard  and the tool  & canvas  patterns.  They all allow 
end  user  personalization.  The  personalization  capability  helps  manage  flow  complexity 
by establishing  shortcuts  for  the  paths  frequently  trodden.  You  can  find  end  user  flow 
personalization  approaches  discussed  at the end  of this  chapter. 

Flow  Semiotics 

Semiotics  is  the  study  of  signs  and  symbols.  It  focuses  on  their  meaning,  usage  and 
interpretation  by humans.  In  order  for  any  schematic  diagram  you  create  to  communicate 

effectively,  the meaning  of its symbols  and wiring conventions  must  be standardized  within 

your professional  discipline. 

Three  standard  semiotic  conventions  are  applied  in IxD  user  flow  diagrams: 

1.  Boxes  represent  objects  (primary  screens). 

2.  Lines  represent  action  pathways  (navigation  logic). 

3.  Time  travels  from  left to right. 

The  standard  engineering  flowcharting  symbols  are  sufficient  for  user  experience 

design.  Like  all  professions,  in  IxD  practice  we  apply  our  own  meaning  to  the  branching 

symbols. 

The  family  of user  flow  symbols  and  their  meaning  in  UX  Magic  is presented  in  the 

sequence  of FIGURES  54A-D,  which  follows. 

Boxes  (Object) 

FIGURE  54A  illustrates  the  foundation  symbols  for  user  flow  charting—the  box  and  the 
stack.  The  box  represents  an  individual  page/screen.  The  stack  symbol  represents a set  of 
identical  screens  that  the  user  navigates  with  a next-previous  behavior.  The  stack’s  layout 
and  behavior  are  defined  in a common  template.  The  only variation  in presentation  within 
the  stack  are  the  content  details  it displays.  Only one  semantic  grid and  grammar  subset  is 
expressed  within a stack. 

The  wizard  widget,  funnel  archetype  and  serial  UX  architecture  are  not  represented 
with  a  stack  symbol,  because  each  of  the  screens  they  contain  must  be  unique.  These 

FLOW 

pail 

deterministic  flows  are  charted  as  a  sequence  of  connected  boxes,  perhaps  with  some 
optional  branches  for advanced  users. 

Boxes  typically  map  to  conceptual  model  objects.  The  archetype  pattern  used  to 
visualize  each  specific  screen  is not  annotated  in the box symbol.  You  can  choose  the screen 
archetype  later  as  a result  of your  flow  decisions  or vice  versa.  Or more  likely,  iterate  on  the 
optimal  combination  of flows  and design patterns. 

Pages  and  Page  Stacks  (Typically  Objects) 

Pages/Screens  are  the  fundamental  unit  of presentation. 
Can  be on  any  device  size.  Web,  desktop,  mobile, 
wearable. 

A page  stack  indicates  a group  of functionally  identical 
pages  whose  navigational  properties  are  immaterial  to 
the  macrostructure  of the  site.  Example,  a  product  detail 
page  off of a Search  result. 

Figure  54a:  Screen/Page  symbols 

The  navigation  entry  and  exit  points  for  related  flows  are  expressed  with  the  open 

bracket  symbol.  The  location  represented  by an  open  bracket  may  refer  to  a  specific  page 

in  another  flow  diagram.  It  may  also  refer  to  another  flow  diagram  in  its  entirety.  The 

location  can  also  be  outside  of  your  application.  Out-of-application  examples  include 
advertisements,  email  links,  SMS  notifications  and a general  search  engine  results  page. 

172 

UX  MAGIC 

Continuation  Points 

Continuation  points  allow  us  to  separate  our  diagrams 
|  into  easily  digestible  sections.  We  use  continuation  points 

to  bridge  the  gaps  between  sections.  A single 
continuation  point  may  list one  or  more  sources  or 
destinations  as  needed. 

Figure  54b:  Continuation  point  symbols 

Lines  (Action) 

You  can  use  several  types  of lines  to  connect  boxes  and  branch  symbols.  These  lines  all 

represent  navigation  pathways  that  can  be taken  as a result  of: 

- 

Actions  invoked  by the user. 

Automated  navigation  invoked  by interaction  logic or business  rules. 

Error-handling  logic  should  not  be  included  in  your  user  flow  diagrams.  Therefore, 

lines  will  generally  indicate  a  positive  pathway  to  the  user’s  goal.  Your  error-handling 

detail  instructions  can  be better  captured  in wireframe  mockups.  Error  handling  is related 

to  content  selected  or  entered  within  the  screen  and  therefore  does  not  need  to  be  action- 

specific. 

The  standard  user  flow  line  types  are  shown  in  FIGURE  54C.  Solid  lines  indicate  a 

mandatory  pathway.  Dotted  lines  represent  an  optional  pathway  available  to the user. 

FLOW 

73 

Connectors  (Typically  Actions) 

Must  go 

P 

Relationships  between  elements  are  depicted  with  simple 
lines.  Connectors  use  arrows  to convey  directionality, 
indicating  how  the  user  will  move  through  the  system.  We 
use  a crossbar  on  the  opposite  end  of the  arrow  to 

Ee  re  oe ee  ae 
ie  =a  >  prohibit  reverse  movement. 

Figure  54c:  Line  types 

Arrows  are  rarely needed  in user  flow diagrams  because  the direction  of time  is enforced 

by the  left-to-right  travel  convention.  Arrows  are  used  occasionally  to  reinforce  clarity 

when  many  branches  exist,  and the  diagram  starts  to get full. 

A  user  may  move  backward  on  either  a  solid  or  dotted  line.  An  example  of  moving 

backward  would  be in response  to a cancel  button.  When  moving backward  is not  allowed,  a 

solid vertical  end cap symbol is placed at the beginning of the line. An example of a disallowed 

back behavior  would  be returning  to the  shopping  payment  page  from  a confirmation  page 

after the order  has been  processed.  To  avoid  both  confusion  and  duplicate  orders,  the user  is 

not  allowed  to return  to the last page  of a shopping  cart  archetype  pattern. 

Explaining Your  Flow  Logic 

You  will  need  to  use  a variety  of branching  symbols  to  fully describe  the  logic  in your  user 
flows.  Each  symbol expresses a different  logical behavior.  Some  symbols  represent  decisions 
the  user  can  make.  Others  describe  system  logic  that  automatically  moves  the  user  to  the 
next  screen. 

The  standard  UX  branching  symbols  are  shown  in  FIGURE  54D.  These  symbols  vary  in 

two  dimensions: 

1.  Who  makes  the decision,  the user  or the system? 

2.  Are  the pathways  mutually  exclusive  or concurrently  valid? 

174 

UX  MAGIC 

Decision  Point:  User  behavior  may  flow  along one  of several  paths. 

al Conditional  Branch:  System  behavior  selects  one  of several  paths based  on  previous  information  and 

state  changes  (e.g.,  logged  in or  not). 
Concurrent  Branches:  User  behavior  generates  multiple  simultaneous  results,  but they must  take  one 
path  only.  Can’t  return  to the other  paths. 
Conditional  Selection:  Same  as conditional  branch  but paths are  not mutually exclusive.  User  behavior 

C| could  come  back  and  take  another  path. 
C) Cluster:  System  behavior  allows  more  than  one  path for certain  conditions.  Appears  downstream  from 

a conditional.  (e.g., launch  3 popup  windows). 

Figure  54d:  User  flow  branching  symbols 

The  most  frequently  used  branching  symbols  are  the  diamond  and  triangle  for 
representing  user-  or  system-guided  navigation.  If the  UX  architecture  is deterministic, 
the  diamond  and  triangle  symbols  alone  may  be  sufficient  for  you  to  describe  the  logic  of 

the entire  flow  sequence. 

The  use  of the  cluster  and  conditional  branching  symbols  may  be  required  when  your 

UX  architecture  is indeterminate.  You  will  use  these  symbols  to  represent  flow  decisions 

that  are  dependent  on  multiple  object-attribute  states.  This  scenario  can  occur  in  direct 

manipulation  user  interfaces  utilizing  the  tool  &  canvas,  swim  lane,  dashboard  and 

workspace  archetypes. 

In  general,  the  use  of concurrent  branching  will  result  in multiple  screens  opening  on 

the  display  surface  in response  to a single  user  action.  In eCommerce,  it might be returning 

the results  of a travel  flight search  in the main  page while  in parallel  opening  an  advertising 

popup.  In a medical  decision  support  system,  multiple  algorithms  may be triggered  during a 
single  recommendation  request.  Each  independent  clinical  model  would  present  its results 
in a separate  browser  tab. One tab would  display the prognostic  life expectancy  calculations, 
while  the second  tab  could  display  the  recommended  diagnostic  decision  tree. 

Diagram  Management 

Best  practice  diagram  annotation  includes  using  a letter-plus-number  naming  convention 
for boxes  and continuation  points (brackets).  This way, they can be precisely cross-referenced 
among a large set of modular  diagrams. 

For  efficiency,  user  flow  modularity  typically  describes  a  specific  task  or  sub-task 
within  an  application.  Creating  a collection  of modular  and  reusable  smaller  flow  diagrams 
is best  practice  and  will  save  you a lot  of time  in the  long  run.  Creating  a  single  diagram 
for  a large  system  is unwieldy.  Many  flows  can  be  reused  from  a variety  of launch  points 

FLOW 

175 

and  different  contexts  within  a product  or  service.  Also,  in larger  teams  different  designers 
and  developers  are  often  geographically  distributed.  Although  the  code  must  integrate 
eventually,  team  members  will  prefer  to have  smaller  modular  diagrams  to work  from  that 
correspond  to their  specific  areas  of responsibility  and  the Agile stories  assigned  to them. 

Grammar  Scripts  the  Flow 

What  makes  user  flow  diagrams  so  powerful  is their  ability  to  envision  precisely  how  your 
experience  narrative  will  unfold  over  time  with  all  its  possibilities,  constraints  and  rules 

expressed  in a consolidated  format. 

That  all sounds  good  in theory,  but what  does  it look  like  in practice?  Stepping  back  for a 

moment  into  our  hypothetical  MatchDog  pet-adoption  case  study,  let me  illustrate  the user 

flows  for several  high-priority  tasks. 

ee MatchDog 

The  Support  (Donate)  Flow 

TABLE  21  re-introduces  the CM for MatchDog.  The  user  task of contributing  financial  support 

to the organization  is represented  by the action-  object  pairs highlighted  in color. 

Objects 

Actions 

Table  21:  Object-Action  grammar  matrix  for  the  MatchDog  service 

The  user  support  flow  is critical  to the  survival  of every  nonprofit.  Donations  can  come 
in  multiple  formats  such  as  cash  or  volunteer  time.  There  are  also  potential  constraints. 
A donation  could  be  restricted  to  the  care  of a  specific  animal  or  event.  It could  also  be an 
unrestricted  contribution  to the general  fund. 

FIGURES  55A  and  55B  illustrate  user  flows  for  collecting  financial  support.  In  each 
example,  you  can  observe  how  the  flowchart  semiotics  communicate  screen  sequencing 
and  rules.  The  annotation  also  maps  each  diagram  symbol  to the  CM  grammar  of relevant 
objects  and  actions. 

176 

UX  MAGIC 

FIGURE  55A  shows  the  unrestricted  support  user  flow.  Here  you  will  see  that  the  action- 
object  pair  this  flow  maps  to  is  donate-organization.  The  MatchDog  home  screen  {H1} 
like  most  nonprofits  would  contain  a  “Donate”  call-to-action  (CTA)  button  somewhere 
on  the  page.  Clicking  on  the  CTA  button  navigates  to  the  first  support  screen  {Si}  that  can 
accept  credit  card  payment.  An  optional  pathway  leads  to  the  volunteer  screen  {S2}.  This 
is represented  with  a dotted  line  connection.  The  user  can  navigate  there  and  come  back  at 
will. 

Organization 
Object 

Volunteer 
Signup  Screen 

Owner 
Object 

User  Profile 
Screen 

Home 
Screen 

Donate  CTA 
Button 

Support 
Screen 

Thank  you 
Screen 

Member? 

Multiple 
Objects 

Money 
Object 

Organization 
Object 

Home 

Screen 

oO. 

Multiple 
Objects 

Figure  55a:  Donate  flow  originating  from  the  home  page 

The  pay  action  trigger  exits  the  support  screen  and  navigates  to  a confirmation  screen 
iC1} to thank  the user  for their  contribution.  While  pay is a local  action,  it is not  of sufficient 
conceptual  size  to merit  inclusion  officially  in the CM grammar  matrix. 

One  additional  bit  of logic  that  needs  to  be  specified  in this  sequence  is blocking  the 
user  from  backing  into  the  support  screen  {S1}  once  the  donation  has been  accepted.  There 
is a small  vertical  mark  at the beginning  of the  connecting  line  to  indicate  the back path is 
not  allowed. 

Asystem rule must  determine where to navigate the user when they exit the confirmation 
screen  {C1}.  This  logic  is shown  with  the  triangle  symbol  in  FIGURE  55A.  It specifies  that 

FLOW 

177 

the  navigation  decision  will  be  made  dynamically  based  on  the  user’s  membership 
status  (attribute)  with  the  nonprofit.  If the  user  is  a member,  their  profile  page  appears 
automatically.  If they are  not  a member,  the home  screen  will  reappear.  Both  options  resolve 
this  navigation  sequence  to a neutral  screen  from  which  the next  flow sequence  may begin. 

The  restricted-scenario  support  flow  is  illustrated  below  in  FiGuRE  55B.  The  action- 
object  pair this  case  maps  to is donate-to-a-dog.  The  origination  point  for this  flow begins 
inside  an  instance  of the  dog detail  screen  {D4}  because  the  restricted  contribution  is for 
the  care  of that  particular  animal.  In this  flow,  the  dog detail  screens  are  represented  with 

the  stack  symbol.  There  could  be a hundred  dogs  available  to browse  through  with  a next/ 

previous  behavior  before  you  choose  one.  Assume  if you  will,  please,  that  the  detail  screen 

{D4}  will  utilize  a  synonym  for  “donate”  visualized  as  a  “Support  this  Dog”  link.  Clicking 

on  the  link  would  navigate  to  the  standard  support  collection  screen  {Si}.  However,  in 

this  flow  additional  content  should  be  passed  along  the  navigation  line.  The  name  of the 

specific  dog should  be displayed  in the  support  screen  verbiage.  This  little  contextual  detail 

is an  example  of the  data  and  rule  precision  specification  requirement  for each  step.  In the 

prior  unrestricted  support  flow,  passing  a dog name  (attribute)  to  the  next  screen  was  not 

applicable. 

Organization 
Object 

Volunteer 
Signup  Screen 

Owner 
Object 

User  Profile 
Screen 

Dog Details 
Screen 

Supporta 
dog Action 

Support 
Screen** 

Pay 
Action 

Thank  you 
Screen 

Member? 

Object(s) 

Money 
Object 

Organization 
Object 

Dog 
Details 

**Pre-select  specific  Dog name  attribute 

Figure  55b:  Donate  flow  from  the  dog detail  page 

178 

UX  MAGIC 

You  can  document  the contextual  passing  of attributes  between  screens  in the footnotes 
of your  flow diagrams.  They should  also be included  in your wireframe  mockups  for screens 
{D4}  and {Si} to ensure  this  detail  is not  overlooked  during coding.  The automation  provided 
by  transferring  the  dog  name  between  screens  facilitates  minimizing  cognitive  load. 
Without  this  automation,  the  user  would  have  to  remember  the  dog’s  name  to  direct  their 
donation  funds.  Implementing  this  automation  rule will  also  minimize  any chance  of error 
such  as  inserting  an  unintended  dog’s name  into  screen  {S1}. 

Find-a-Dog  Flow 

The most  mission-critical  use  case  is matching  dogs to potential  owners.  First-time  owners 
will rarely have sufficient  knowledge of dog breeds,  their personalities  and care  requirements 
to make  an  unassisted  decision.  They will need  interactive  support.  You  can  find the relevant 

grammar  pairs highlighted  in TABLE  22.  The  adoption  action  spans  both  the  owner  and  dog 

objects.  The  search  and browse  behaviors  involved  in looking  through  the  catalog  are  non- 

transactional  and therefore  not  included  in the grammar  matrix. 

Objects 

Actions 

Table  22:  Object-Action  pairs  for  matching  a  dog and  potential  owner 

The  organization  has  an  AI  that  evaluates  human  profile  information  to  provide  a 
ranked  list  of suitable  dogs.  This  is just  an  inter-species  dating  site  that  matches  animal 
personalities  to human  needs.  The flow illustrated  in FIGURE  55¢  assumes  the use  of a multi- 
step  questionnaire  to  collect  the  human  profile  information.  If a  long  page  questionnaire 
was  to be used,  there  would  be only one  box at that  point  in the  diagram. 

FLOW 

179 

Owner  Object  (profile  building) 

Questionnaire 
Demographics 
Screen 

Questionnaire 
Personality 
Screen 

Questionnaire 

Photo 

Screen 

Prev/Next* 

Prev/Next* 

Done” 

Note:  Decided  to  make  this  a 3-step  wizard 

*Purely navigational  actions  not part of conceptual  model 

Dog Object 

Dog Catalog 
Screen 
(Filter  =  All) 

Don’t  meet 

criteria 
ry 

Matches  for 

you  screen 

© 
Dog Object 

Figure  55c:  Al  matching  flow  to  find  the  perfect  dog 

FIGURE  55C  also  illustrates  both  the diamond  and triangle  branching  symbols  within  the 

same  flow.  The  diamond  branch  (user  decision  logic)  occurs  if the  user  clicks  the  terminal 

action  in  the  last  questionnaire  step  {Q3}.  The  NO  branch  indicating  non-completion 

would  most  likely  be  caused  by the  user  cancelling  out  of the  questionnaire.  The  diamond 

represents  system  logic  to  check  if the  potential  owner  has  a criminal  record.  MatchDog’s 

policy is to ensure  no  prior animal  abuse  convictions  before  facilitating  a pet adoption. 

If the user  cancels  out  of the  questionnaire,  then  the  flow  must  specify which  screen  to 
navigate  to.  If the  potential  owner  does  not  pass  the  background  check, a rejection  notice 
will be displayed  {C2}. Which  future  screen  to navigate  the alleged  criminal  to post rejection 
is an  exercise  left to you,  the  reader!  Consult  with  your  attorney  first.  You  don’t  want  to  get 
sued  for libel  as  a result  of your  UX design. 

If the  background  check  passes,  this  flow  ends  at  the  continuation  point  “Matches  for 
you”  bracket  {D3}.  This  is the  first  screen  in  FIGURE  55D  where  the  next  user  flow  diagram 
begins.  On the matches  screen,  the list of candidate  dogs would  appear  in ranked  order. 

From  the  recommend  dogs  screen  {D3}  the  user  would  click  into  the  same  dog details 
stack  {D4}  you  saw  in the  restricted  support  flow.  Within  this  stack,  they either  find  a dog 

180 

UX  MAGIC 

they would  like  to  meet  or  not.  That  decision  is represented  by the  first  diamond.  If they 
don’t  find  a  dog,  they  can  be  prompted  to  retake  the  questionnaire  and  perhaps  broaden 
their  acceptance  criteria.  A user  decision  to  retake  the  questionnaire  navigates  to  the  flow 
defined  previously  in  FIGURE  55c.  A “No”  response  navigates  the  user  to  the  home  screen 
continuation  point {H1}. This would  be a very poor time  to ask for a donation  since  the user’s 
goal was  not  fulfilled,  which  is why no  connection  point  exists  in  this  diagram  to  FIGURE 
55A.  That  is a business  decision,  not  a UX  one. 

Dog Object 

Matches  for 
you  screen 

Dog Details 
Screen 

® 

Retake 
Questionnaire? 

Choose 

ot 

Adoption 

Screen  | Organization  & 

@ 

Dog Object 

Questionnaire 

S 
Shi 

Owner  Object 

Figure  55d:  Dog selection  flow 

Once  the  potential  owner  has  found  the  perfect  dog at  the  top  diamond  symbol  (or at 
least  one  they would  like  to meet  in person),  the  flow  navigates  to the  adoption  screen  {Aj} 
continuation  point. 

The  flows  depicted  in  FIGURES  55A  through  55D  fulfill  the  business  requirements  and 
meet  the UX goal of minimizing  the number  of steps.  There  could be alternative  flow designs 
that  are  as  good or better. 

The  decisions  you captured  in your user  flows  can  accelerate  the construction  of detailed 
wireframes.  From  the  flow  diagrams  in the  previous  four  figures,  the  following  high-level 
deductions  can  be made: 

FLOW 

181 

1.  Thenumber  of screens  needed 

2.  Howthey  connect 

3.  What  information  should  be passed between  them 

4.  When  and where  to enforce  business  policy rules 

These  decisions  dovetail  nicely  with  choosing  archetypes  and  all  the  other 
considerations  that  you  must  account  for in the visualization  framework  layer.  In fact, they 
can  be considered  the screen  production  bill  of materials  for your  UX design. 

Business  and  Legal  Implications  Must  Be Captured 

All  user  flow  designs  must  account  for both  business  priorities  and  legal  regulations.  Two 

different  sign-in  flows  are  illustrated  in FIGURES  56A  and 56B.  The  security  implications  and 

the  resulting  experience  are  quite  different  when  you  compare  the two  alternatives. 

I’m  sure  you  have  experienced  both  of these  flows  many  times  in  the  same  week  of 

your  busy  schedule.  Most  likely  you  speed  through  them  on  the  way  to  your  goal without 

considering  why they are  different.  Choosing  one  flow  over  the  other  is a business  decision, 

not  a UX one. 

High Security—Authenticate  First  Example... 

The  security  flow  shown  in  FIGURE  56A  can  begin  from  many  external  continuation  points. 

A single  click  in  any  one  of them  leads  to  a mandatory  sign-in  screen  before  any  content 
can  be displayed.  Following  user  credential  verification,  the flow navigates  to a personalized 
home  page  {H2}.  That  seems  simple  enough,  does  it not?  This  is the  sign-in  flow  you  will 
experience  in high-risk  scenarios. 

For  medical  products,  there  is  a  legal  requirement  to  protect  patient  privacy.  Even 
on  a  mobile  device  secured  with  biometrics,  you  will  experience  this  sign-in  flow.  Once 
connected,  another  business  policy  determines  what  will  happen  next.  The  application 
can  automatically  disconnect  the  user  if left  unattended  for  some  time  or  be  left  running 
indefinitely. 

182 

UX  MAGIC 

Search 
Result 

Email 
Link 

a 

ts 

Sign-in 
Page 

User  Known 

Personalized 
Home  Page 

Text 

i 

© 

Desktop 
Icon 

Not  Known 

Non-secure 
organization  Info 
Page 
© 

& 

Figure  56a:  First  sign-in  flow  with  security  check  (high-risk  scenario) 

If the  user  credentials  fail  in  this  flow,  the  system  logic  represented  by the  diamond 

symbol  navigates  to a page  with  generic  organizational  information  or  instructions  on  how 

to  request  an  account.  In  a  medical  system,  there  will  not  be  a  self-service  sign-up  flow. 

Accounts  will  be  authorized  by the  IT  department  based  on  the  user’s  clinical  role.  If the 

user  has  forgotten  their  password  and  has  to look  it up,  they could  be navigated  back  to the 

sign-in  {S1}  page  in  a  single  click—as  the  continuation  point  bracket  following  page  {01} 

indicates. 

This  style of security  first  log-in flow logic is typical  of financial  services  and  enterprise 

applications  as  well.  But  it is not  failsafe.  All  digital  devices  can  be  hacked.  In  the  most 
high-risk  scenarios,  multi-factor  authentication  is required  because  devices  can  be stolen. 
Possession  of the application  alone  never  truly guarantees  the identity of the legally entitled 
user.  For  multi-factor  authentication,  the  flow  above  would  work  if entering  the  dynamic 
keycode was  part of the page  {S1} contents.  If the keycode  is handled  on  a separate  page,  then 
an  additional  box  symbol  would  be inserted  between  {S1} and the triangle  symbol.  Whether 
it is one  screen  or  two  is a UX decision,  not  a legal one,  though  it might be prescribed  by the 
authorization  technology  vendor. 

FLOW 

183 

Low  Security—Shop  Immediately  Example... 
I am  sure  you  noticed  that  the  high-risk  scenario  is  not  commerce  friendly.  You  would 
be  unlikely  to  create  an  account  just  to  browse  a  store  catalog.  Such  a mismatch  between 
flow  and  user  expectation  would  yield  a high-friction  experience.  It would  definitely  have 
a  negative  revenue  impact.  Therefore,  the  low-risk  flow  variation  always  allows  content 
access  before  explicitly  invoking  the credential-verification  step. 

FIGURE  56B  includes  the  system  logic  (diamond)  for  implicit  user  identification. 
Lightweight  user  credentials  can  be contained  in embedded  links  or  browser  cookies.  This 

extra  profile  information  will  drive  the  display  of personalized  home  page  content.  If an 

identity  mistake  is made  or  the  launch  link misused,  the  initial  risk is low.  Note  that  in the 

flow diagram,  the home  page  box is labeled  “Assumed”  known. 

This  flow  variation  postpones  explicit  credential  verification.  It will  be  requested  later 

if the  user  makes  a  purchase.  The  shopping  cart  checkout  flow  including  the  sign-in  step 

would  be captured  in a separate  diagram. 

The  user  may  manually  sign  in  from  the  home  page,  but  in  this  flow  diagram  that 

pathway  is depicted  with  a dashed  line because  it is optional. 

Search 
Result 

Email 
Link 

Text 
Message 

Desktop 
Icon 

Assumed  Known” 

Personalized 
Home  Page 

ards 

me 

known? 

NOLAN  OWS) 
Generic 
Home  Page 

== 

Combined  Sign-in 
or  Sign-up  and 
Sign-out  Page 

@ 

© 
: 

*Note:  There  would  be a log-in  during  the 
payment  flow  for security  (reuse  screen  S3) 

Figure  56b:  Content  first  sign-in/up  user  flow  (low-risk  scenario) 

184 

UX  MAGIC 

FIGURE  56B  also  contains  a  multi-action  page  {S4}  if no  user  identity  can  be  assumed. 
From  a flow  perspective,  the  exact  next  user  action  cannot  be  inferred;  so,  several  are 
offered  in the  same  page.  The  user  could  sign in, sign up or  sign out  in page  {S4}.  Providing 
these  concurrent  options  supports  the  case  of mistaken  identity  that’s  common  to  shared 
computing  devices. 

An  example  of a  mistaken-identity  scenario  is  signing  out  of your  spouse’s  Amazon 
account  and  signing  back  in  as  yourself  on  a  shared  family  computer.  Depending  on  the 
product  and  cost,  not  doing  so  might  constitute  a personal  risk but not  a legal one  except  in 

the most  extreme  case. 

Personalization  for Flows 

You  have  the  option  of allowing  users  to  personalize  UX  flows  within  your  designs.  This 
capability  can  be  implemented  implicitly  through  automation  or  explicitly  via  technology 

embedded  in the UX architecture. 

Page  history  lists  provide  implicit  automated  flow  personalization  because  they  can 

be  used  as  navigation  shortcuts  between  screens.  Bookmarks  and  favorites  are  an  explicit 

navigation  supplement.  Moreover,  really smart  systems  (those  that  have been  gamified)  can 

decide  to skip steps  in a flow based  on  prior user  behavior.  We will  get to this  kind  of trick in 

the next  chapter. 

The most  explicit manual  form  of flow personalization  is the macro-scripting  language. 

Scripting  tools  allow  users  to  augment  the  flow by creating  small  programs  that  can  link  a 

combination  of actions  together  and  apply them  to  a selected  object.  The  script  can  operate 

within  or between  screens.  A commercial  example  is the Visual  Basic  language  embedded  in 
MS Word  and  Excel.  By recording  (or coding)  and  then  naming  the macro-script,  it becomes 
an  embedded  part of the experience.  In theory,  it becomes  a personal  extension  of the overall 
grammar  as a sort  of super-action.  In practice,  it accelerates  the  flow  by linking a series  of 
local  actions  together  in one  step. 

The Value  of Procrastination 

Sometimes  procrastination  can  simply your  life.  Why decide  today when  you  can  wait  until 
tomorrow?  Tomorrow  might bring a better  understanding  of the problem  scope. 

Let’s  take  a minute  and  itemize  all the pattern  and  content  decisions  we  did not  need  to 
make  while  thinking  through  the  support  and  find-a-dog  user  flows.  These  decisions  are 
important  but belong at a different  framework  layer. 

FLOW 

185 

We did not  concern  ourselves  with  any of the following: 

Screen  archetype  selection 

Screen  verbiage  for how the funding will be spent 

Placement  of the local  donate  action  link or the global CTA donate  button 

Enumeration  of the volunteer  opportunities  and times  (org attributes) 

The  dog detail  screen  stack  depth  or  the user’s  position  in it 

The  dog detail  screen  layout 

Whether  the  rejection  screen  for criminals  provides  a policy explanation 

Ranking  order  on  the  “Matches  for you”  screen  (e.g., personality  fit, size) 

What  widget  is used  to show  the recommended  matches  (e.g., list  or  card) 

These  kinds  of  decisions  would  be  a  time-consuming  distraction  while  you  were 

comparing  flow  alternatives  in  pursuit  of  minimizing  both  the  total  screen  count  and 

number  of steps  in your  UX  design. 

You  may  have  made  some  of  these  decisions  already  if you  started  sketching  at  the 

visualization  layer  instead  of the  flow  layer.  Some  decisions  might  be  predetermined  in  a 

corporate  UI  template  you  must  follow.  However,  in cases  where  you  are  designing a totally 

new  product  from  scratch,  you  might  start  at  the  flow  layer  before  focusing  on  design 

pattern  visualization,  layout  of content  details  (attributes)  and  screen  verbiage. 

Best  Practice  Flow  Planning,  When  and  How  Much  Scope? 

The most  important  planning  decisions  you  should  make  for designing  user  flows  are: 

1. 

a 

When  to  insert  them  in your  design  cycle? 

Which  flows  are  most  critical  for user  success  (the top-left  quadrant  in your  priority 
matrix)? 

Which  business  and  regulatory  rules  must  be  captured  in flows  (and  who  needs  to 
sign off that these  are  technically  correct)? 

Introducing  the  flow  design  step  before  selecting  UX  design  patterns  for  the  highest- 
priority  and  highest-risk  tasks  will  save  you a lot  of time  and  energy  and  avoid  reworking 
substantial  portions  of your  sketches,  wireframes  and mockups. 

186 

UX  MAGIC 

Iteration,  Iteration,  Iteration... 
Iteration  is both  an  expected  and a desirable  part  of the  creative  process.  Like  most  UX 
professionals,  you  have  probably  embraced  iteration  as  a core  value.  While  you  are  focusing 
onthe  IxD flow layer, it may become  apparent  to you that small adjustments  to your grammar 
and  design  patterns  are  required  to  generate  the  optimal  experience.  In  theory,  grammar, 
patterns  and  flow are  distinct  IxD  structural  layers.  In practice,  they comprise  an  integrated 
system.  You  will  need  to juggle  all three  simultaneously  as  you  iterate  toward  your  final  UX 
specification. 

Flow  Design  Stakeholders 

User  flows  are  a boundary  artifact  that  serve  the  differing  needs  of the various  stakeholders 

in  your  product  development  community.  The  graphical  nature  of  a  flowchart  diagram 

facilitates  an  unambiguous  representation  of interaction  logic  for  all  of them.  A narrative 

textual  description  of interaction  sequencing  will  likely be misinterpreted  by many  of them. 

I personally  would  not  consider  any  IxD  ideation  stage  complete  without  specifying  user 

flows  for the high-priority  tasks.  Flow  design  is also  applicable  at the  execution  stage to the 

full  task  set  to  ensure  precise  implementation  by your  developers  for  both  front-end  code 

and back-stage  business  logic. 

While  UX  teams  are  the  producer  and  most  frequent  consumer  of user  flow  diagrams, 

the broader  stakeholder  community  derives  value  from  them  as  well  in many ways: 

Product  management—helps  articulate  the impact/logic  of business  rules. 

Developers—  define  the state-transition  logic for objects. 

QA team—can  convert  flows  into  test  scripts. 

Technical  writers—can  plan  documentation  structure  before  screen  mockups  are 
available. 

The  user  flow  diagram  is  second  only  to  the  prioritization  matrix  in  its  ability  to 
facilitate  precise  technical  discussions.  Stakeholder  alignment  regarding  both  problem 
definition  and  solution  proposals  is  a  recurring  UX  management  goal.  The  combined 
communication  effectiveness  of  these  two  IxD  artifacts  in  achieving  that  goal  is 
unsurpassed.  Their  deployment  will  minimize  the  frequency  of excessively  long meetings 
which  you  are  forced  to  attend.  That  alone  is a blessing  and  a good  reason  to  use  both  user 
flow diagrams  and the task-prioritization  matrix  within  your UCD  process. 

FLOW 

187 

In  my  university  lecture  sequence,  | intermix  lessons  related  to  the  flow 
and  visualization  framework  layers.  We  take  an  overview  slice  through  the 
framework  and  then  return  later  in the  semester  to successively  drill  deeper 
into each  layer. This approach  would  lead to a chaotic  book format  that would 
be  hard  to  reference.  The  accompanying  IDF  online  classes  follow  the  more 
nuanced  and  intertwined  learning sequence of this material  and  include  many 
more  examples. 

Flow Assignment 

The  assignment  for  practicing  flow  design  is very  simple.  The  most  mission- 
critical  user  flow for MatchDog’s  financial  success  has already  been  identified. 
This  is the  end-to-end  adoption  process.  The  first  part  of building  the  user 
profile  has  been  illustrated  in the  book. 

Your  assignment  is: 

* 

¢ 

¢ 

Create  an  alternative  flow  for the  profile-building  process. 

Create  an  alternative  flow  for the dog-selection  process. 

Create  the  final  flow  (not  found  in  the  book)  to  meet  the  dog  and  take 
delivery. 

Please  find  the complete  instructions  on  the  IDF  MatchDog  project website. 

In the  MatchDog  design  brief,  you  will  find  several  business  policy  decisions 
that  need  to  be  enforced  within  the  user  flows.  Be  sure  to  annotate  the 
boxes  and  lines  in your  flow  diagrams  and  also  your  wireframes  with  their 
corresponding  objects,  actions  and  rules. 

188 

UX  MAGIC 

References 

1 

2 

Laurel,  B. (2014)  Computers  as  Theatre,  2nd  Ed. 

Garrett,  J. J. (2002)  Visual  Vocabulary  for Information  Architecture  and  Interaction  Design. 
http://www.jjg.net/ia/visvocab 

3  Laubheimer,  P. (2016)  WireFlows:  A UX Deliverable  for Workflows  and Apps.  https://www. 

nngroup.com/articles/wireflows 

4,  Wikipedia  (2019)  RITE  Method.  https://en.wikipedia.org/wiki/RITE_Method 

5  Rosenberg,  D.  (2019)  MatchDog  Build  Your  Portfolio  Project:  Flow,  Interaction  Design 

Foundation: 

_https://www.interaction-design.org/literature/article/matchdog-build- 

your-portfolio-project-flow 

CHAPTER  7 

Game 

Visualization 

User experiences  are never  neutral!  They always guide user behavior  in a direction  influenced 

by the  system  owner’s  goals.  Effectively  guiding  human  behavior  with  software  requires 

convincing  the  user  to trust  technology.  Success  or  failure  in building  and  maintaining  this 

trust  determines  whether  the  user’s  relationship  with  the  experience  you  provide  will  be 

empathetic  or  hostile.  Trust  or  the  lack  thereof  also  affects  the  perceived  level  of accuracy, 

value  and  fairness  users  attribute  to a product  or  service  offering. 

Today,  software  technology  has  elevated  interactive  behavioral  guidance  to  a  science 

with  far  greater  reach  and  accuracy  than  its  pre-digital  predecessors.  From  targeted 

advertising  to  personal  fitness  tracking,  Al  combined  with  Big  Data  has  enabled  the 
possibility  of  invasive  user  manipulation  in  every  software  domain.  Incentivizing  a 
patient  to  maintain  a complex  medication  regimen  is undoubtedly  a beneficial  behavioral 
manipulation.  At other  times,  perhaps  the majority,  the major benefit  accrues  to the system 
owner  often  at the expense  of the consumer’s  capital  and privacy. 

The  science  behind  behavioral  manipulation  is  not  new.  Before  computers  existed, 
governments  incentivized  citizen  behavior  through  tax  policies  to  encourage  home 

190 

UX  MAGIC 

ownership,  population  growth  and  market  investment.  Similarly,  customer  loyalty 
programs  dating  back  to  the  1960s  incentivized  consumer  spending  toward a particular 
brand.  Another  classic  organizational  manipulation  is the  reward  of achievement  badges  to 
motivate  competition  and  instill  social  status  norms.  The  Boy Scouts  of America?  have  been 
motivating  children  this  way  since  1910.  They  invented  a system  of merit  badges  which  are 
awarded  for each  skill  level  or  completion  of public  service  activity  a boy scout  achieves— 
culminating  in the Eagle  Scout  status  level.  For those  unfamiliar  with  this  organization,  the 
process  is similar  to achieving a black belt  in one  of the martial  arts. 

What  do  these  historical  examples  of proactively  incentivizing  human  behavior  have 
in common?  They all utilize  game  theory  to  guide,  manipulate  and  motivate  their  targeted 
audience. 

Does  game  theory  apply to UX conceptual  models? 

The  answer  is  simple  and  perhaps  unfortunate.  Yes,  it  does.  Every  design  decision 

you  make  influences  the  pathway  and  velocity  users  take  through  a UX.  “But...  there  is no 

manipulation  in any of my designs,”  you  may be thinking.  Sorry,  this  is a self-deception. 

All interaction  designs  actively  guide the user  in two  ways: 

- 

- 

Implicitly  through  action-object  prioritization  and  flow sequence 

Explicitly  by offering  or withholding  real  and virtual  rewards 

The prime  directive  for conceptual  model  design  is to minimize  cognitive  load.  Doing so 

demonstrates  profound  respect  for users’  precious  time  and  mental  energy.  Your  decisions 
in prioritizing  some  tasks  (action-object  pairs)  above  others  constitutes  a value  judgement 
that hopefully  serves  the majority  well.  Providing  the capability  of end  user  personalization 
empowers  users  to  more  efficiently  achieve  their  individual  goals.  The  cumulative  weight 
of IxD  decisions  made  in the  grammar,  visualization  and  flow  framework  layers  implicitly 
introduces  active  guidance,  whether  intended  or not.  Suboptimal  design  in these  framework 
layers  will  result  in Usability issues  but generally  won’t  cross  any ethical  boundaries. 

However,  the  moment  you  explicitly  utilize  game  theory  in  IxD,  you  cross a line  that 

introduces  greater  risk and  requires  a more  vigilant  level  of responsible  practice. 

This  risk  increases  in four  dimensions: 

Ethics 

Legal compliance 

- 

Product  rejection 

GAME 

191 

Brand  devaluation 

These  risks  are  not  theoretical.  Let  me  share  a news  story  that  some  of you  may  have 

missed,  which  illustrates  what  malfeasance  looks  like. 

An  extremely  dangerous  instance  of  manipulating  consumer  trust  occurred  when 
T-Mobile  delivered  phones  in  the  US  market  that  offered  a  fake  ringtone  when  outside  of 
their  coverage  area’.  This  fraudulent  “gamed”  interaction  was  intended  to  persuade  users 
that  the coverage  area  was  more  extensive  than  actually  provided.  Once  discovered  in 2018, 
it resulted  in a $40-million  FCC  fine  anda  product  recall.  However,  the  ethical  issue  is even 
more  striking.  This  false  design  affordance  created  a serious  safety issue  for  911 emergency 
calls.  Someone  could  have  died.  You  don’t  want  to be the  designer  whose  name  is associated 

with  this  kind  of hall-of-shame  headline.  You  will  get caught  eventually  if you  cross  to the 
dark side. 

Danger Ahead 

Users  recognize  when  systems  are  gamed.  If they subscribe  to  the  underlying  service  value 

proposition  and  believe  the  rules  are  fair,  they  may  engage  productively.  At  times  their 

satisfaction  level will be increased  via game  participation.  However,  if they don’t believe  the 

game  is fair,  they will  disengage.  If they  can’t  disengage  (e.g.,  gamification  of work),  they 

will subvert  the game  and become  hostile  toward  both  the experience  and their employer  for 

forcing  it upon  them. 

Explicitly  manipulating  the  user  experience  via  game  theory  techniques  is  ripe  for 
legal compromise  as  well.  This  is because  effective  user  guidance  involves  surveillance  and 
psychological  modeling.  The  latter  is prone  to  cultural  bias,  making  it almost  impossible 
to  treat  everyone  fairly.  What’s  more,  regulations  pertaining  to  user  privacy  and  consent 
to  tracking  vary  internationally.  And...  there  are  consequences  for breaking  these  laws,  as 
evidenced  by Facebook’s  $5-billion  fine  in 2019?  related  to the Cambridge  Analytica  privacy 
breach  where  users’  personal  identities  were  illegally  accessed  by a third  party  in order  to 
target  political  advertising  during  the  2016  US elections. 

Cultural  Landmines 
I bumped hard into the game theory cultural boundary several years  ago.  It was  in the context 
of a  corporate  leadership  class  project.  Our  challenge  was  to  improve  the  internal  talent 
management  process  for leadership  growth.  The  status  quo  was  that  all managers  received 

192 

UX  MAGIC 

an  annual  per-employee  training  budget.  This  money  would  then  be  uniformly  allocated 
without  regard  to  staff  interest  or  employee  growth  potential.  If the  annual  allocation  for 
a  staff  member  was  not  used,  it was  lost.  Developmental  needs  and  career  potential  were 
assumed  to be identical  for all employees.  Therefore,  a manager  could  easily avoid  proactive 
allocation  of their  training budget  given the organizational  norm  at that time. 

An  additional  constraint  imposed  on  the  project  team  was  that  the  overall  corporate 

training  budget  could  not  be increased. 

Our  team  invented  a gambling  game  that  encouraged  managers  to  bet  their  budget  on 
high-potential  employees  only.  In  return  for  their  wager,  managers  were  rewarded  with 
additional  training  budget  if those  select  few  employees  were  successful  in  the  future. 
The  game  rules  were  simple.  If the  sponsored  employee  was  promoted  to  a  new  position 
in a different  company  division,  the  sponsoring  manager  would  get  50%  of their  training 

investment  rebated.  Also,  any  promotion  of that  individual  thereafter  would  also  return 

some  smaller  rebates  to each  sponsoring  manager  in the mentee’s  career  growth  chain.  The 

desired  game  outcome  was  that  successful  leadership  mentors  would  accumulate  a  large 

training budget  funded  by the career  progress  of their  mentees.  The  mentee  could  be in any 

company  department;  they did  not  need  to  be a direct  report.  The  manager  could  then  use 

this  additional  capital  to  invest  in  other  high-potential  employees’  growth,  thus  creating 

a  sustainable  cycle  of leadership  investment  within  a  fixed  budget.  The  game  introduced 

a motivational  return  on  investment  (ROI)  element  lacking  in the  legacy  process.  The  UX 

prototype  included  a leaderboard  to publish  the manager-mentor  ROI  rankings  quarterly. 

The  US  subsidiary  human  resources  (HR)  head  immediately  agreed  to  pilot  this  talent 
management  game  approach.  However,  the  European  HR  counterpart  vetoed  the  idea  as 
unsuitable  for  their  unionized  labor  force.  In  the  name  of  global  HR  policy  consistency, 
the  idea  died  immediately  and  publicly  in front  of the  company’s  board,  to  whom  we  were 
presenting. 

Sharing  this  story  is  not  intended  to  discourage  the  application  of  game  theory  to 
solve  problems.  It  simply  serves  to  illustrate  the  cultural  complexity  that  can  emerge  if 
stakeholders  believe  the  game  deployment  will  weaponize a social  or  business  process  ina 
fashion  contrary  to  cultural  norms.  In this  instance,  the  European  cultural  objection  would 
remain  valid  regardless  of whether  the  game  implementation  was  on  paper  or  automated 
via software. 

GAME 

193 

UX Architecture  Constrains  Game  Theory 
The system owner  is who  decides  to deploy a particular technology.  They may be an  employer 
seeking  to  increase  workforce  productivity  or  an  individual  choosing a fitness  application 
for  personal  use.  In  an  experience  design  that  utilizes  a  deterministic  UX  architecture, 
the  system  owner  goals  are  easy  to  identify  and  measure.  Examples  include  shopping  on 
websites,  processing  a mortgage  application  and participating  in a social  network. 

Products  with  an  indeterminate  UX  architecture  such  as  creative  tools  for  writing, 
coding  and  video  editing  are  not  suitable  for game  theory  injection.  There  are  two  reasons 
for this.  Indeterminate  tools  contain  multiple  independent  navigation  paths  and  support  a 

plurality  of possible  user  goals.  Therefore,  it is very  hard  to match  any surveillance  tracking 

data  with  user  intent  or  a  short-term  goal.  Moreover,  behavior  within  a  creative  software 

tool  is  unlikely  to  be  motivated  by extrinsic  rewards.  The  personal  expression  resulting 

from  the creative  task itself provides  its own  strong  intrinsic  reward. 

Introducing  secondary  game  incentives  inside  a creative  tool just adds  noise,  not  value, 

to  the  personal  creative  experience.  However,  the  user  community  websites  for  these  same 

creative  software  tools  can  benefit  from  game  theory  techniques  to  motivate  production  of 

user-generated  content  and voluntary  peer-to-peer  technical  support  contributions. 

Familiar  Manipulations 

Game  theory  can  be injected  to  guide  user  behavior  in the  enterprise,  consumer,  social  and 
medical  software  domains.  In all domains  it is applied  either to encourage  doing more  or less 
of some  activity.  It can  also be applied to motivate  the user  to perform a task differently  or  at 
an  alternative  point  in time. 

An inventory  of familiar  system  owner  goals which  can  be gamified  appears  in TABLE  23. 

Increasing 

Decreasing 

Table  23:  Common  behavioral  targets  for applied  game  theory  in  UX 

194 

UX  MAGIC 

IxD  Game  Theory  Flavors 
In UX practice,  applied  game  theory  techniques,  like  ice cream,  come  in several  flavors.  The 
most  frequently  served  flavors  are  these: 

ils 

Gamification 

Pe 

Gameful  IxD 

3. 

Captology  (Computers  as  Persuasive  Technology*  or  Persuasive  IxD) 

Let  me  take  a minute  and  provide a brief  description  of the  IxD-applied  game  flavors. 
Each  will  be  covered  in  greater  detail  after  we  journey  through  their  shared  theoretical 

basis. 

1.  Gamification  is the application  of game  principles  to incentivize  productive  work or 

increase  personal  performance.  In the  context  of a fitness  application,  gamification 

is used  to motivate  the consumer  to  run  faster  or  farther. 

Gameful  IxD  substitutes  a  proxy  game  for  a  transactional  task  experience. 

Successfully  playing the game  indirectly  completes  the task.  An  example  of gameful 

IxD  would  be submitting  a travel  expense  report  by collecting  sets  in  a digital  card 

game. 

Captology  utilizes  digital  technology  to  incrementally  persuade  the  user  to  change 

their  behavior  or  beliefs.  Its  underlying  applied  psychology  is  similar  to  a human 

coach  or  a salesperson.  Diet  and weight  management  applications  utilize  captology. 

So  do  all  eCommerce  shopping  sites.  In  captology,  the  ultimate  result  is  achieved 
when  the desired  behavior  change becomes a habit  and technological  intervention  is 
no  longer essential  to maintaining  the desired  behavior. 

From  a  technical  perspective,  these  three  approaches  have  distinct  differences. 
However,  they all utilize  some  traditional  gaming  concepts,  as  illustrated  in FIGURE  57.  Their 
manipulative  methods  become  more  subtle  as  they move  up the food chain  from left to right. 

GAME 

195 

Captology 

rife «  Using  technology  to 

persuade  user  to change 
behavior 

Gameful  IxD 

«  Substitution  ofa 

game  as  a  proxy  fora 
transactional  task 

+ 

Intrinsically  fulfilling 

*  Generate  feeling  of 

at  competence  & autonomy 

Gamification 

«  Addition  of reward 

elements  to  incentivize 
productive  work 

Pure  Games 

¢  Entertainment 

¢  Learning  (war) 

*  Voluntary  engagement 

¢  Rules  and  competition 

(not free  play) 

*  Lack  of consequences 

e  Compelling  narrative! 

Figure  57:  Continuum  from  pure  games  to  persuasive  technology 

The purpose  of pure games  is to entertain,  educate  or facilitate  problem solving (aserious 

game).  The  goal  in  a  pure  game  is the  completion  of the  game  itself  and,  if educationally 

focused,  the acquisition  of the  skills  necessary  to complete  the game  and  apply them  in real 

life. 

User  engagement  and  satisfaction  with  a  pure  game  is  primarily  determined  by 

narrative  quality.  Player satisfaction  correlates  with  the user’s  ability to empathize  with  the 
storyline  and participate  in its narrative.  In multi-player  games,  competition  and status  are 
often  driving  factors.  Consider  for  a moment  that  Wikipedia  can  be considered  a  “serious” 
game.  Authors  participate  voluntarily  and  for  free.  They  are  motivated  by both  the  status 
conferred  as  a contributing  expert  and by sharing their personal  knowledge  in service  of the 
larger community. 

Pure  game  design  has  its  own  family  of invention  and  validation  methods*°’®  that  are 
beyond the scope  of this book.  Moreover,  the creative  process  and goals of pure  game  design 
are  not  the same  as  those  in product  design.  The goal of a product  or  service  is to complete  a 
work or personal  task.  The insertion  of  a game  aspect  around  this  task is supplemental. 

196 

UX  MAGIC 

All  IxD  game  theory  flavors  rely  on  user  surveillance  (tracking)  and  behavioral 
psychology.  They  also  share  some  common  design  patterns.  Where  they  differ  from  a 
conceptual  model  perspective  is the  grammar  element  they manipulate  to  drive  behavior 
modification. 

Spoiler  alert... 

- 

- 

+ 

 Gamification  incentivizes  actions. 

Gameful  IxD  utilizes  object  substitution. 

Captology  manipulates  attribute  presentation. 

There  are  many  good books  on  gamification,  gameful  design  and  captology?°"%™.  In 
addition,  there  are  psychologically  grounded  methods  for  designing  to  induce  behavioral 
change  that  do not  utilize  game  theory  as  their  foundation”. 

The  next  chapter  section  focuses  on  the  common  theoretical  foundation  for  the  three 

IxD  game  flavors.  Following  this,  the  practical  integration  of each  flavor  into  UX  design  is 

presented.  Please  note  that  while  each  flavor  gets  its  own  chapter  section,  like  ice  cream 

you  can  combine  flavors  in the  same  dish  (or user  experience)  for improved  enjoyment  and 

increased  motivational  effectiveness.  I will  point  out  some  flavor  mashups  along the way  in 

key examples. 

IxD  Game  Theory  Fundamentals 

Quantitative  models  of both  behavior  and  user  tasks  must  be constructed  to  actively  guide 
software  users.  Algorithms  use  these  models  in  combination  with  the  game  definition  to 
determine  when  and  how  to  dynamically  adjust  interaction,  offer  rewards  and  manipulate 
content  presentation.  Longitudinal tracking and constant  feedback determine  the beginning, 
the end  and  the  duration  of the interactive  game  engagement  loop. 

If you  decide  to  dynamically  adjust  an  interaction  design  by applying  game  theory,  it 
requires  research,  technology  and  imagination.  You will  need  to specify  the  comprehensive 
logic for the following: 

1. 

User  tracking 

2.  Behavioral  modeling 

3.  Motivational  targeting 

4.  Game  definition 

GAME 

197 

Each  of  these  four  game  theory  infrastructure  pillars  merits  an  entire  book.  As 
previously  noted,  such  books  can  be  found.  Also,  all  of these  infrastructure  areas  require 
a  significant  amount  of  code  to  enable  them.  Fortunately,  there  are  over  100  software 
toolkits  available  to  accelerate  the  construction  of  a  game  design  embedded  within  a 
transactional  user  experience.  The  reason  there  are  so  many  toolkits  is that they often  need 
to  be  domain-  and  device-specific.  As  always,  a  toolkit  doesn’t  guarantee  quality;  it just 
reduces  engineering  cost.  Every  IxD  game  theory  deployment  is unique,  and  user  research 
diligence  is required  or  the  whole  house  of cards  will  easily  fall.  A bad  implementation  of 
game  theory can  destroy  an  otherwise  competent  UX design. 

1. User Tracking 

Tracking  user  behavior  requires  software  instrumentation.  This  is a technical  precondition, 
so  that’s  where  we  will  start.  It also  requires  sophisticated  analytics  for the  comparison  of 

prior individual  history with  aggregated  population  data  trends. 

Two  categories  of user  tracking  facilitate  user  motivational  guidance: 

* 

- 

Proactive  surveillance—feeds  the  model  and  knows  when  to  start/stop  an 

intervention 

Performance  tracking—measures  progress  toward  goal  completion  (playing  the 

game) 

Targeted  eCommerce  content  depends  on  proactive  surveillance.  Every  time  you  place 

a  product  in  a  digital  shopping  cart,  that  activity  is  recorded.  If you  later  remove  it, the 
information  trail  remains  behind.  The benign viewing  of product  information  is also  stored 
in specialized  browser  cookies  on  your  devices  to  be  utilized  in the  future  by advertisers. 
You  experience  this  repeatedly  after  searching  for new  car  information.  Advertisements  for 
that  same  model  keep  appearing  on  every  unrelated  website  you  visit  even  though  the  ads 
are  no  longer  relevant  to you. 

Proactive  surveillance  is  not  immediately  apparent.  Days—even  weeks—later,  it can 
be  used  to  trigger  a recommendation  message  or  offer  a discount.  While  this  surveillance 
works  in real time  with  recommendation  algorithms,  it can  also  be applied  asynchronously. 
Big  data  computer  science  techniques  are  used  to  store  and  analyze  the  frequency  of 
objects,  actions  and  attributes  invoked  as  an  experience  progresses.  This  is  imprecisely 
referred  to as  “clickstream  data.”  While  objects  and actions  are  the main  target for tracking, 
relevant  attributes  are  also  recorded.  Your  favorite  color,  for example,  is an  attribute  that  is 

198 

UX  MAGIC 

easy  to  track.  If you  purchase  clothing  online  and  show a color  preference,  over  time  you 
will find shopping  sites  default  to that color when  displaying  similar  merchandise—perhaps 
going so  far as  to recommend a car  in the color  of the blouse  you  recently  purchased.  Clearly 
these  sites  assume  this  color  value  default  will  make  their  goods  more  attractive  to you  as 
you browse  through  their  pages. 

Individual  click-stream  data  history  alone  is insufficient  to  drive  active  user  guidance. 
Most  suggestion  engines  depend  on  aggregate  population  data.  Recommended  products 
“popular  with  similar  shoppers”  are  a  result  of  big  data  analytics  observing  a  large 
population  over  an  extended  period.  Since  shopping  is deterministic,  the  system  owner’s 
goal of increasing  total  cart  value  in every  transaction  is both  transparent  and predictable. 

The  second  type of software  instrumentation  is real-time  performance  tracking.  This  is 

the  ongoing  measurement  of game  progress.  It also  requires  recording  of object  and  action 

frequency  as  well  as  timing within  the  flow.  The  lack of an  action  taking place can  also  bea 

relevant  signal to the customer  or  patient behavioral  model. 

In medical  or  fitness  apps,  the  count,  duration  and  actual  time  period  must  be recorded 

to  drive  the  supporting  algorithms.  For  example,  in  a  medication-adherence  app,  it  is 

important  to  know  not  only if the  user  took  their  prescribed  pills  each  day but  also  if they 

took  them  on  time.  This  subtle  distinction  within  the  data  collected  changes  the  coaching 

content  the  system  will  offer.  Motivating  a patient  who  is willfully  skipping  a medication 

is quite  different  from  guiding  a user  to  adhere  to  the  precise  time  the  pill should  be taken. 

It is also  important  to  understand  the  clinical  function  of the  medication  in  order  for  the 
coaching  algorithm  to work  properly.  If  a patient  chooses  to  skip a pain medication  because 
they  are  feeling  better,  the  adherence  algorithm  should  certainly  not  remind  them  to  take 
it. On the  other  hand,  missing  a routine  insulin  dose  is cause  for alarm,  meriting  aggressive 
interruptions  from  the system  until  the user  responds. 

When  enterprise  experiences  incorporate  games  to motivate  productivity  improvement, 
the  action  tracked  and  rewarded  is explicit.  For  example,  in a sales  application  every  order 
placed  (an action)  can  adjust  an  individual  or  team  leaderboard  position.  If the  leaderboard 
is based  on  revenue  as  opposed  to  deal volume  (two  different  attributes),  then  the purchase 
order  amount  is what  the  tracking  system  would  publicly  reflect.  However,  both  the  data 
values  for  revenue  and  volume  will  always  be  recorded  and  analyzed  inside  the  game 
software  infrastructure. 

2. Behavioral  Modeling 

Behavioral  modeling  is  the  second  pillar  of game  infrastructure.  These  models  may  be 

GAME 

199 

generic  or  domain-specific.  For complex  products  such  as  those  related  to health  and safety, 
multiple  behavioral  models  may be required  within  a single  game  implementation  to cover 
the full set  of personas  and possible  motivational  recommendations. 

To illustrate  the behavioral  model  range  from  generic  to domain-specific,  two  examples 
follow.  The  first  comes  from  general  game  research,  and  the  second  is from  patient  user 
research.  In  between,  there  are  many  possible  behavioral  models.  Plan  on  investing 
significantly  in  your  own  research.  There  are  rarely  predefined  models  that  would  be 
immediately  applicable,  but  sometimes  you  might  find  one  suitable  to  your  own  product 
design  area  in one  of the domain-specific  gaming platforms. 

A General  Behavioral  Model 

The most well-known  game persona  research  is Bartle’s  player types”.  Bartle’s  research  was 

directed  at pure  game  design;  however,  it contains  foundational  insight  that  is applicable  to 

IxD. 

Bartle  found  that  game  players  can  be grouped  into  four  categories.  The  categories  and 

the population  percentage  measured  in each  is listed  below: 

1. 

Killer  (<1%) 

2.  Achiever  (10%) 

Socializer  (80%) 

4.  Explorer  (10%) 

The  killer  persona  simply  wants  all  others  to  fail  in  order  to  feel  gratification.  The 
achiever  is  focused  on  their  personal  performance  relative  to  others  and  is  motivated  by 
friendly competition.  Achievers  desire  the social  status  reward  of public  recognition  for their 
performance.  Socializers  are  interested  in  the  community  benefit  and  human  engagement 
opportunity  resulting  from  game  participation.  They  tend  to  be  motivated  by the  game’s 
meaning  (identifying  with  the narrative)  and  a sense  of community  (belonging  to the group 
or  team).  Explorers  are  curious  and  desire  to  master  the  game  for  self-satisfaction.  How 
others  perform  in the game  is of little  interest  to them. 

In  both  enterprise  and  consumer  contexts,  collaborative  gamification  is  the  mostly 
frequently  adopted  approach  because  the majority  of users  fall  into  the socializer  category. 
Even  when  competitive  gamification  is  utilized,  it  is  often  done  in  teams  to  include  a 
social  dimension.  Players  are  often  more  motivated  (by social  norms)  to  not  let down  their 
teammates  than they are  to be rewarded  for their  own  personal  performance. 

200 

UX  MAGIC 

An  interesting  example  of social  gamification  can  be  found  in the  Nissan  Leaf  electric 

auto  owner’s  portal UX.  Two  screens  from  this  design  appear  in FIGURE  58. 

December/11 

Distance  Traveled 

45.8  mites 

Eco  Tree  Record 

Average  Energy  Economy 

Tot a I: 

c 

7 ethos / kW 

orm 

Regional  Rankings 

Personal  Game 

ro  Emission 

Driving  History 

@ 

Worid  Eco  Forest 

Eco  Trees  scquired  by  drivers  eround  the  world 

Team  Game 

Figure  58:  Personal  versus  team  dashboard  in  Nissan  Leaf  owner’s  portal 

In  the  left  screen,  individual  driver  efficiency  is  rated  from  average  to  very  good. 

Note  that  there  is  no  level  for  poor  driving.  This  constitutes  an  intentional  and  explicit 

manipulation  of user  trust.  Rating  anyone’s  driving  as  poor  would  be  a  demotivator  and 

cause  disengagement.  Trees  represent  a  unit  of  atmospheric  carbon  emission  prevented. 
Trees  are  the  currency  in the  game  economy  of this  experience  (more  on  economies  later). 
The  right  screen  presents  a  social  dashboard  comparing  all  Leaf  drivers  in  Japan,  North 
America,  Europe  and  the  Middle  East.  This  display  can  also  compare  the  cumulative  trees 
earned  by drivers  in all 50 US states.  The  left  screen  might be more  attractive  to the achiever 
player persona,  while  the socializer  might find the  global team  dashboard  more  engaging. 

The  critical  IxD  insight  we  can  derive  from  Bartle  is that  a  social  game  structure  will 
have  a  higher  potential  for  success  than  other  game  styles.  In  the  enterprise  domain ) 

GAME 

201 

employees  can  naturally  relate  to their  co-workers  as  a real  team.  In the consumer  domain, 
users  can  relate  to their  friends  as  a virtual  team.  This  is why most  exercise  trackers  contain 
a community  feature  in their  goal-setting  experiences  and  performance  leaderboards. 

A Domain  Behavioral  Model  (Medical) 
Chronic  disease  sufferers  don’t  compete  with  each  other  to  see  who  has  worse  symptoms. 
Furthermore,  patient  data  is legally  protected,  which  constrains  traditional  social  gaming 
approaches.  Utilizing game theory ina  patient application might initially seem  inappropriate, 
but  it drives  several  products  that  have  been  proven  to  deliver  outstanding  patient  results. 
From a personal  perspective,  I find  medical  applications  to  be  the  most  interesting  and 
rewarding  domain  in which  to  apply  game  theory.  But...  you  have  to  get it right.  There  is no 

room  for error. 

The  psychological  models  required  for  health  and  patient  medical  apps  complement 

Bartle’s  general  player  persona  research.  They  don’t  displace  it.  These  solutions  utilize 

sophisticated  multi-dimensional  algorithms.  For  example,  a  social  game  style  can  be 

used  in disease  management  apps  to  offer  a community  even  if the  patient’s  identity  must 

remain  anonymous.  At the same  time, motivation  for medication-adherence  support  within 

the same  solution  will be based  on  individual  patient  diagnosis  and utilize  persona-specific 

behavioral  models  for each  individual. 

A hypothetical  patient  persona  behavioral  model  will  serve  as  an  example  of domain 

specificity.  While  based  on  many  years  of  consulting,  this  model  is  a mashup  spanning 

multiple  pathologies  and  is constructed  for illustration  purposes  only. 

A chronic  disease  support  solution  might support  the following  personas: 

1. 

Proactive  patient—independence  is  their  top  priority,  coping  OK,  open  to  better 

approaches. 

2.  Resigned  sufferer—believes  improvement  is not  possible. 

3.  Untrusting—might  be  managing  their  chronic  disease  manually  but  skeptical  of 

technology. 

4.  Oppositional—willfully  noncompliant. 

5.  Worse—has  more  direr  problems  than  this  particular  disease. 

Utilizing  IxD  game  theory  techniques  has  the  potential  to  motivative  the  first 
three  personas.  However,  in  doing  so  it won’t  use  the  same  behavioral  model  for  each.  A 
different  game  design  is needed  to  accommodate  the  variance  in  beliefs  regarding  both 

202 

UX  MAGIC 

disease  management  and  technology.  This  creates  a  UX  challenge  to  quickly  determine 
which  persona  behavioral  model  is  appropriate  during  the  on-boarding  process.  If this 
can’t  be  accomplished  upfront,  then  it  is  necessary  to  monitor  usage  for  some  time  in 
order  to  determine  the  appropriate  model  before  introducing  any  game-based  rewards  or 
recommendations.  The  last  two  patient  personas  are  unlikely  to  even  consider  a  mobile 
solution.  They would  require  personal  human  outreach  to  coach  them  into  one  of the  upper 
three  categories.  This  doesn’t  mean  that  game  theory  is not  applicable  to  improving  their 
situation,  only that  doing so  via technology  is not  a viable  entry  point. 

The  BlueStar  diabetes  solution  from  WellDoc  is an  example  of a patient  outcome  success 

that  incorporates  a very  sophisticated  approach  to coaching  patients.  This  solution  is one  of 

the  first  instances  of “digital  medicine.”  Several  screens  are  shown  in  FIGURE  59.  BlueStar 

utilizes  AI  in  an  expert  system  knowledgeable  in  treatment  regimens  ranging  from  diet 

and  exercise  only to insulin  dependence.  It incorporates  captology  techniques  for engaging 

patients  like  a  human  coach  and  educator  would  on a daily  basis.  It  also  utilizes  weekly 

challenges  (quests  in game  parlance)  to  help  users  focus  on  both  tracking  and  improving 

their  health.  As you  read  about  motivators  and mechanics  in the following  sections,  you can 

refer back to  FIGURE  59  and  spot many  instances  of them  in just this  small  subset  of screens. 

“~@& BlueStar 0 

Diabetes  101 

fe 

Course  1:  Getting  started 

Sart Lessors $ 

Keep  up  the  good  work! 

Figure  59:  BlueStar  patient  user  experience  for Type  2 diabetes  management 

BlueStar  is  prescribed  by doctors  and  reimbursed  by insurance  companies.  It  is  FDA 
approved  as  a class  2 medical  solution.  In clinical  trials,  BlueStar  usage  reduced  the average 
AiC  (an  important  longitudinal  blood  glucose  measure)  of high-risk  diabetics  by almost 
two  points.  An  A1C  level  above  6.5 is a diabetes  diagnosis.  Some  of the  most  popular  non- 
insulin  pharmaceuticals  for type  2 treatment  demonstrate  results  in the  1-1.8  range.  Here  is 
an  example  where  software  utilizing  the  most  sophisticated  IxD  methods  can  outperform 
a  pill.  And...  best  of  all,  there  are  no  drug  interactions  or  side  effects  resulting  from  the 

GAME 

203 

lifestyle  and  clinical  guidance  it provides. 

3. Motivational  Targeting 

Accurate  alignment  with  human  motivations  is a significant  factor  in applied  game  theory 
success  or  failure.  It is our  third  infrastructure  pillar.  Human  motivators  can  be  separated 
into  two  categories,  intrinsic  and  extrinsic.  Intrinsic  motivators  provide  an  internal 
psychological  reward  to  the  individual  user.  They  are  not  dependent  on  what  other  users 
think,  and they have  no  fungible value  or public visualization.  Intrinsic  motivators  reinforce 
a positive  self-image  as  a  result  of successful  goal  completion.  Extrinsic  motivators  offer 
tangible  rewards  or  punishment.  Often,  the  comparison  to  other  players’  performance 

determines  the user’s  interpretation  of reward  value  or  rank.  By making  status  information 

public,  how  others  view your  performance  affects  how you view yourself. 

TABLE  24  lists  the most  commonly  leveraged  psychological  motivators  for IxD. 

Intrinsic 

Extrinsic 

Autonomy 

Belonging 

Creativity 

Curiosity 

Learning 

Love 

Mastery 

Meaning 

Pleasure 

Table  24:  Commonly  leveraged  intrinsic  and  extrinsic  motivators  for  IxD 

Enterprise  gamification  and  eCommerce  captology  deployments  target  extrinsic 
motivators.  The  external  rewards  they  offer  can  be  either  virtual—such  as  points  in  a 
game—or  real, such  as  miles  that have  a cash  conversion  value  in a frequent-flyer  program. 
Gameful  IxD  relies  entirely  on  intrinsic  motivators  to facilitate  user  goal attainment. 

Extrinsic  motivators  have  a  shorter  shelf  life  than  intrinsic  ones  for  sustaining  player 
engagement.  Their value  must  be progressively  raised  over  time  to sustain  the same  level  of 
performance. 

Gamification  in particular has been  criticized  for its over-reliance  on  points,  badges  and 
leaderboards.  Disengagement  over  time  is predictable,  particularly  when  the  rewards  are 
virtual.  Users  tire  of the game  more  quickly when  there  is nothing  real  at stake,  if they were 
ever  truly interested  in the first  place.  Captology  also  leans  heavily  on  extrinsic  motivators 

204 

UX  MAGIC 

such  as  time-limited  discounts  and  illusions  of scarcity,  both  of which  play  on  the  user’s 
fear of loss. 

Intrinsic  motivators  such  as  belonging  (community)  and  mastery  are  typically  more 
successful  in  sustaining  long-term  engagement.  This  is  also  important  since  Bartle’s 
research  indicates  90%  of the potential  population  fall  into  either  the socializer  or  achiever 
player persona  categories. 

Nonprofit  organizations  leverage  intrinsic  motivators  such  as  love,  belonging  and 
meaning  to  build  a sustainable  support  base.  Corporations  can  collaborate  with  nonprofits 
to  create  a win-win  game  where  an  extrinsic  motivator  is converted  into  an  intrinsic  one. 
An  early employer  of mine,  in the  pre-Internet  era,  used  this  flip from  extrinsic  to intrinsic 
motivator  to  incentivize  patent  filing.  Patent  filings  are  a  labor-intensive  documentation 

process  that  inventors  dislike.  The in-house  patent  attorneys  gamed  the process  by creating 

a  departmental  (social)  competition.  The  game  rules  were  simple.  You  could  keep  your 

$500  patent  filing  bonus  or  automatically  donate  it to  the  local  children’s  hospital.  R&D 

departments  immediately  started  competing  to  generate  donations.  I suspect  that  most  of 

them  had  children  born  in that hospital.  I did. 

Monthly  “leaderboard”  cafeteria  posters  were  utilized  to  publish  contribution  totals 

by department.  At  the  end  of each  fiscal  year,  the  game  restarted.  (Time  boundaries  are 

important  and  will  be  introduced  shortly.)  I don’t  recall  if the  team  with  the  maximum 

donations  got a trophy.  This  game  facilitated  a friendly  social  competition  for the benefit  of 

others,  which  inherently  makes  us  feel good about  ourselves  as humans.  It was  a sustainable 
game  and  went  on  for  years.  The  desired  corporate  game  outcome  occurred  because  the 
number  of annual  patent  filings  increased  without  raising  the bonus  amount  per invention. 
What’s  more,  it probably  lowered  the  hospital’s  cost  of fund  raising,  a  secondary  financial 
benefit  above  the  annual  donation  total. 

The  big take-away  here  is that  the  targeted  motivation  type  must  be compatible  with 
the  behavioral  model.  If your  product  design  must  support  multiple  persona  behavioral 
models,  like  the  medical  one  previously  discussed,  a  one-size-fits-all  approach  to 
motivational  targeting  will  not  succeed.  The  most  effective  motivators  will  be different  for 
each  user  persona. 

4. Game  Definition 

Don’t  reach  for your sketchpad just yet. We need to delve  into the fourth  infrastructure  pillar 
before you pick up your pencil or marker.  Game  definition  is a right-brain  activity that blends 
applied  psychology  and  computer  logic.  Once  you  specify the game  definition,  you will have 

GAME 

205 

the  conceptual  foundation  and  requirements  necessary  to  start  sketching  (aka  designing) 
the game  visualization  and  flow. 

A game  definition  is an  integrated  system  consisting  of six elements: 

Mechanics  (game-style  pattern  and flow combinations) 

Economy 

Rules 

Time  boundaries 

Engagement  loop (psychological  reinforcement  technique) 

Cheating  disincentives 

Gamification,  gameful  IxD  and captology  may utilize  all six elements  or a subset.  Within 

each  IxD  game  flavor,  the same  element  may  differ  in implementation,  patterns,  complexity 

and  importance  to the  game’s  mission. 

Please  note  that  there  is no  “best”  game  definition.  A plurality  of effective  games  could 

be  invented  for  any  combination  of  behavioral  model,  target  motivators  and  tracking 

system.  This  is similar  to the IxD visualization  layer where  several  different  design patterns 

could  all be valid  expressions  of the  same  conceptual  model  grammar. 

The  game  system  definition  is  the  operational  equivalent  of  user  stories  at  the 

IxD  grammar  layer.  The  combination  of  these  six  elements  defines  the  requirements 

and  constraints  for  a  secondary  game  experience  that  you  will  embed  into  the  primary 

transactional  one. 

Mechanics 
Game  mechanics  are  a  blend  of  design  patterns  and  flows  that  communicate  the  game 
rules,  progress  and  results.  There  is  a  huge  variety  in  both  granularity  and  taxonomy  in 
the  literature  on  game  mechanics.  As  noted  previously,  there  are  entire  books  and  courses 
dedicated  to this topic.  Fortunately,  all we  need  here  is  a summary  of how they are  related  to 
IxD.  To facilitate  curation  of the hundreds  of known  game  mechanics,  they are  grouped  into 
the high-level  categories  shown  in TABLE  25. 

206 

UX  MAGIC 

Category 

Game  Mechanics  -  Design  Patterns 

Achievement 

Connection 

Constraints 

Feedback 

Narrative 

Ownership 

Privilege 

Reciprocity 

Recognition 

Role  play 

Points,  badges,  currency,  skill  mastery,  personal  best  score 

Humor,  community,  knowledge  sharing,  nurturing,  protection 

Puzzles,  structure  building,  territory  control,  gravity 

Progress  indicators,  give/receive  reviews  & ratings 

Quest,  history,  mystery,  power,  triumph 

Collections,  virtual  and  real goods 

Restricted  access,  personalized 

Exchanges,  gifting,  caring for others,  user-generated  content 

Levels,  status,  leaderboard,  trophy 

Avatar,  cloaking,  hero, villain,  sage,  healer 

Self-expression 

Organizing  chaos,  creating  virtual  worlds,  customization 

Sports 

Urgency 

Conflict,  tournaments,  bidding,  turn-taking,  races 

Time  limit,  scarcity 

Table  25:  Frequently  used  game  mechanics  by category 

The  secret  sauce  for  IxD  application  is  identifying  the  optimal  combination  of 

motivators  and  mechanics  that  will  drive  the  desired  behavioral  outcome  for  each 

persona.  Some  categories  are  better  suited  to  satisfying  intrinsic  motivators.  Others  are 

only  appropriate  to  extrinsic  motivators.  Some  mechanic  categories  can  support  both. 

For  example,  many  intrinsically  motivated  hobbies  involve  collecting  items  such  as 

coins,  stamps  or  signed  souvenirs.  Collection  is one  mechanic  in  the  ownership  category. 

Consumers  will  spend  considerable  sums  on  completing  a  set  of  items  for  their  own 

satisfaction.  The  same  collection  mechanic  is  used  to  drive  extrinsic  motivation  within 

travel  loyalty  programs.  The  user  collects  benefits  and  status  based  on  miles  flown  or 

duration  of hotel  bookings.  This  is a  powerful  motivator.  I know  several  people  who  will 
book  additional  flights  to  nowhere  at the  end  of each  year  if they are  at risk  of losing  status 
on  their  favorite  airline. 

TABLES  26A  and  26B  present  mainstream  secret  sauce  pairings  of  the  behavioral 
motivator  and  mechanics  categories.  Just  like  pairing  wine  with  food,  these  represent 
conventional  suggestions  to get you oriented.  You  are  free to explore  your  own  pairings.  Just 
remember  that  it’s  the  user’s  taste  and  palette  that  will  determine  pairing  success,  not  the 
designer’s. 

GAME 

207 

Intrinsic  Motivator 

Potential  Game  Mechanics  Categories 

Autonomy 

Belonging 

Privilege,  Self-expression 

Connection,  Self-expression,  Reciprocity,  Narrative 

Mastery 

Meaning 

Pleasure 

Constraints,  Achievement,  Recognition 

Connection,  Role  Pay, Self-expression 

Achievement,  Self-expression 

Table  26a:  Intrinsic  motivators  to  game  mechanics  mapping  suggestions 

Extrinsic  Motivator 

Potential  Game  Mechanics  Categories 

Greed 

Praise 

Status 

Recognition,  Feedback 

Recognition,  Privilege 

Recognition,  Role  Play 

Table  26b:  Extrinsic  motivators  to  game  mechanics  mapping  suggestions 

The  sophistication  of  tracking  instrumentation  which  can  be  implemented  either 

technically  or  legally  may  constrain  the  selection  of game  mechanics.  Trackable  user  data 

determines  the  set  of possible  real-time  interactions  that  can  move  the game  play forward. 
For  example,  it is  easy  to  track  a  CTA  button  click  and  award  points  for  each  instance  of 
its  selection.  However,  tracking  a  user  through  a role-playing  game  requires  elaborate 
measurement  and modeling  of many  variables. 

Economy 
Game  economies,  just  like  real  ones,  require  capital  assets  that  can  be  earned,  spent  and 
exchanged.  Capital  accumulation  results  from  user  action  within  the  UX  as  determined  by 
the game  rules.  All forms  of capital must  be quantifiable,  though  their value  may range  from 
purely social  status  to financially  tangible  goods  and services. 

IxD  game  economies  utilize  both  real  and virtual  capital.  Virtual  capital  has value  only 

208 

UX  MAGIC 

within  the game  context.  Real capital can  be converted  to cash value  (made  fungible)  outside 
of the game. 

Examples  of both  kinds  of capital  include  these: 

Virtual  capital: 

Badges 

Collections  (virtual  objects) 

Connections 

Friends 

Group  membership 

Levels  (for mastery  & recognition) 

Likes 

Points 

Referral  count 

Resources  (for an  avatar) 

Reviews  count 

Territory 

Real  capital: 

Access  (to special  services) 

Charitable  contributions 

Digital  goods  (media,  subscriptions) 

Discounts 

Food 

Physical  merchandise 

Money 

Time  off 

Advanced  game  designs  utilize  a combination  of both  virtual  and  real  capital  and allow 
their  exchange.  For  example,  frequent-flyer  programs  award  status  levels  based  on  yearly 
and  lifetime  cumulative  travel.  The  award  level  opens  access  to  services  as  well  as  points 
(virtual  capital)  which  can  be  redeemed  for  flights  and  hotels.  The  game  rules  contain 

GAME 

: 

209 

accelerators  for  benefits  and  bonus  acquisition  based  on  the  consumer’s  current  status 
level.  Benefits  can  include  early boarding  and  access  to  premium  lounges.  Also,  points  can 
be purchased  with  real  money  to  push  the  user  over  the  next  achievement  boundary  of a 
virtual  level.  In this travel  example,  the economic  exchange  between  virtual  and real capital 
is bi-directional. 

Real  capital  rewards  feed  an  extrinsically  motivated  engagement  loop.  Virtual  capital, 
such  as  a  social  media  friend  count  may  support  either  an  intrinsically  or  extrinsically 
driven  engagement  loop.  Public  versus  private  presentation  of  capital  accumulation 
determines  which  type  of motivator  is targeted.  For  example,  the point total  for a personal 
best  score  in  a private  game  would  appeal  to  the  achiever  player  persona  and  leverage  the 
mastery  intrinsic  motivator.  If the  point  total  is made  public  in a sales  team  leaderboard, 
it  significantly  shifts  the  game  definition  toward  the  competition  and  status  extrinsic 
motivators. 

Time  boundary 

MileagePius  program 

UNITED & 
MileagePlus 

Three 
currencies  drive 

The  world's  most  rewarding  loyalty  program.” 
wae eis  vill daly acodtar 
ne  cre:  a  Ee 

ania 

ee 

the  rewards 

; 

Let  your  loyalty  take  you  further. 

level 

Learn 

about  Premier 

status 

25%  BACK  ON  UNITED 
INFLIGHT  PURCHASES 
Get  rewarded 
with  your  Card 

Figure  60:  Example  of currencies  and  time  boundary  in a  loyalty  program 

FIGURE  60  contains  an  example  of United  Airlines’  customer  loyalty  program,  which  is 
heavily  gamed.  The  rules  for determining  status  involve  three  currencies.  The  first  two  are 
related  to miles  flown  and number  of flights.  The third  is a real-to-virtual  conversion  based 
on  spending  with  their  branded  credit  card.  There  are  also  time  boundaries  in the  UX.  All 
accumulations  that  count  toward a status  level  are  normalized  to  YTD  (Year  to  Date)  and 
will  restart  in the  next  fiscal  year.  The  ability to convert  miles  (virtual  currency)  into  a free 
plane ticket  also  expires. 

Are  you  wondering  why there  are  two  independent  measures  for tracking  actual  travel 
(miles  versus  segments)?  It is to  prevent  cheating.  We'll  cover  minimizing  cheating  before 
we  finish  this section. 

210 

UX  MAGIC 

Rules 
Game  tules  define  the  accounting  system  for the  economy.  In conjunction  with  the persona 
behavioral  model,  they determine  what type of suggestion,  guidance,  reward  or punishment 
to offer  at any point during  the game  flow. 

Examples  of game  rules  include  the following: 

Accelerators  earned 

Per-action  capital  payout 

Benefits  earned 

Capital  exchange  rates 

Expertise  levels 

Level  achievement  measures 

Number  of players  on  a team 

Player  roles 

Penalties  (ways  to lose  capital) 

Purchase  costs  (virtual  or  real) 

Public  or private  display  of data 

Task completion  payout 

Virtual  avatar  ownership 

Virtual  territory  ownership 

- 

Virtual  material  possession 

Insert  your  own  ideas  here... 

The  degree  of tracking  sophistication  that  can  be  implemented  may  limit  the  viability 
of some  game  rules  in the same  fashion  that  it limits  mechanics  selection.  Outside  of these 
technical  limits, the possibilities  for game rules are only subject to the UX team’s  imagination 
and  privacy  laws.  However,  within  consumer,  enterprise  and  medical  applications,  the 
simpler  the  rules  the better.  Remember,  in IxD  the use  of game  theory  is supplemental.  It is 
provided  to  accelerate  the  completion  of a meaningful  user  goal  or  task.  Game  completion 
by itself means  nothing.  It is not  a goal as  it would  be in a pure  game  entertainment  context. 
Making the rules  complex  to increase  the challenge  is generally  counterproductive  and will 
likely reduce  user  engagement,  not  encourage  it. 

GAME 

2i1 

FIGURE  61  Shows a subset  of the rules  that  define  currency  exchange  rates  in Dropbox  as 

they try to motivate  business  and  user  growth. 

“fe Upgrade  your  account 

Upgrade  to Dropbox  Pro to get lots  more  space 

J 

Upgrade  to  a  Business  account 
Get  Dropbox  for  Business  for your  team 

.  Refer  friends  to  Dropbox 

Spread  the  love  to  your  friends,  family,  and  coworkers 

3 

Connect  your  Facebook  account 

Share  folders  with  your  friends  and  family  in  a snap 

.  Connect  your  Twitter  account 

Invite  your  friends  to  Dropbox  with  a  tweet 

@ 

Follow  Dropbox  on  Twitter 
P 

Stay up to  date  with  the  latest  Dropbox  tweets 

1 TB 

17TB 
or  more 

125  MB 

125  MB 

125  MB 

Rules  for 
rewards 

Figure  61:  Rules  for  benefits  and  exchange  rate  from  Dropbox 

The  currency  is  cloud  storage  space.  A  direct  referral  is  worth  500MB;  posting  or 
following  on  Twitter  is only worth  125MB.  The  game  mechanics  employed  are  reward  and 
reciprocity.  Dropbox probably considers  this just marketing  and not  a game  inside  corporate 
meetings,  but in the end  all forms  of marketing  can  be reduced  to a motivational  game. 

Time  Boundaries 
Communicating  clear  time  boundaries  is a precondition  for game  success.  There  are  many 
types  of time boundaries  to be considered.  They include: 

- 

- 

Duration  of  the  game  (monthly  versus  lifetime,  or  ending  when a fixed  goal  is 

reached); 

Time  normalization  for metrics  (most  social  posts  per  month  versus  total  lifetime 
posting count), 

212 

UX  MAGIC 

Time  limits  for task completion  to be eligible  for a reward  (e.g.,  process  10  orders  in 
an  hour);  and 

- 

Feedback  presented  in real  time  or  delayed. 

Time  boundaries  applied  to  leaderboard  analytics  can  be absolute  or  relative.  Absolute 
bounding  informs  users  of their  achievement  level  in comparison  to  all players,  regardless 
of  tenure.  Relative  time  bounding  limits  comparison  in  the  leaderboard  to  individuals 

who  have  been  in  the  game  for  a  similar  period  of time.  This  prevents  new  players  from 

becoming  discouraged.  If a  new  user  learns  that  experts  have  over  10  million  points  and 

they are  starting  out  with  only 1,000  points,  the  distance  to mastery  feels  insurmountable. 

Therefore,  relative  time-bound  games  will  only display  a few players  who  are  ranked  above 

you  and  most  will  create  a  few  virtual  (fake)  players  that  are  ranked  below.  No  one  finds 

being at the very bottom  motivational. 

The  Nissan  Leaf  owner  portal  has  a  very  clever  mechanism  for  dealing  with  a  prior 

record  of suboptimal  driving  performance.  It motivates  drivers  to  get  back  into  the  game 

and do better  in the future.  It is shown  in FIGURE  62  below. 

2@ro  emission  [rere se 

Telematics  Service 

en png  erin 

egarpmmr  tree wer  ese 

r ‘alt Driving  History 

A Route  inna  asia  Ww Ail Into Feeds a 

Le 

I 

Oia 

aaa  a  a  ae  a  a  aa 

Distance  Traveled 

Eco 

Ti 

©  Tree  Record 

Average  Energy  Economy 

‘ 

Total: 

<3  7 mites /kWh 

Average 

Good 

Very  good 

Regional  Rankings 

. 

Ranked 

oe 

6.  523  2 

fn 

Reset  Record 

‘View Graph | 

Reset  button—user  gets  to  start  their  record  over 

Figure  62:  Reset  button  to  allow  user  to  reinitialize  tracking 

The reset  record  action  allows  the user  to start  with  a clean  slate and remove a history of 

overly aggressive  battery consumption  in their personal  dashboard. 

GAME 

213 

Engagement  Loop 
An  engagement  loop  is created  through  the  combination  of the  mechanics,  feedback  and 
positive  reinforcement  incorporated  into  the  game  definition.  The  goal  is to  continuously 
reinforce  the  players’  motivation  to  participate.  If they lose  interest  before  the  game  time 
boundary  is reached,  they will  drop off. 

There  are  four task variations  to consider  when  defining the engagement  loop: 

1. 

Repetitive  task scenario 

2.  Dynamic  content  creation 

“4  Economic  incentive  activity  (e.g., shopping) 

ve  Progressively  disclosing  the game 

In  the  repetitive  task  scenario,  game  theory  is  applied  to  relieve  boredom  and/or 

develop  a  sense  of co-worker  community.  Examples  include  call  center  case  work  or  rote 

data  entry  tasks.  Because  these  tasks  don’t  change  over  time,  the  engagement  loop  design 

must  continuously  evolve,  or  it loses  effectiveness.  The mechanics,  feedback  techniques  and 

rewards  value  must  adjust  over  time  in response  to player activity  at both  the individual  and 

aggregate  level.  This  can  involve  the  introduction  of additional  levels  or  avatars  previously 

undisclosed  as  a  surprise  or  the  escalation  of  extrinsic  reward  values  as  achievement 

levels  are  reached.  In  the  repetitive  task  scenario,  an  engagement  loop  based  on  intrinsic 

motivators  and  mechanics  such  as  community  and  charity,  as  previously  described,  will  be 

more  durable  over  a longer period. 

In a dynamic  content  environment  such  as  social  media,  there  is a natural  engagement 
loop  driven  by the  constant  refreshing  of  user-generated  content.  If there  was  nothing 
new  to  discover  every  time  you  landed  on a social  website,  you  would  quickly  abandon  it. 
The  intrinsic  curiosity  motivator  is always  pushing  the  user  to  check  in.  In  this  case,  the 
engagement  loop  mechanics  and  feedback  mechanisms  do  not  need  to  evolve  rapidly  to 

maintain  user  interest. 

214 

UX  MAGIC 

Figure  63:  Engagement  approach  by Kumar  and  Herger  in  Gamification  at  Work 

Deals  and  discounts  drive  the  engagement  loop  in  eCommerce.  These  mechanics 

leverage  the  extrinsic  motivators  of  reward-benefits  and  fear  of  loss.  They  also  depend 

on  the  fact  that  the  deals  themselves  undergo  a continuous  refreshing  of offers.  However, 

the  underlying  engagement  loop  is powered  by the  economic  incentive  to  save  money  or 

get  the  best  deal.  Those  incentives  don’t  decrease  as  a  result  of  continued  participation. 

Amazon  Prime  (or any  other  purchasing  club)  is an  example  of a gamed  economic  incentive 

environment.  Free  shipping,  discounts  and  other  fungible  value  exchanges  reinforce 

participation  with  little  decrease  in user  enthusiasm  as  a result  of extended  time  exposure. 

The  Prime  yearly  fee triggers  the  reciprocity  mechanic.  You  have  spent  the  money  and  now 

you  feel obligated  to leverage  it instead  of shopping  elsewhere. 

In  health  applications,  one  of the  most  common  approaches  to  the  engagement  loop 
definition  is presenting  a daily list  of recommendations  and  tasks  to the  user.  This  is a form 
of progressively  disclosing  the game.  FIGURE  64  contains  an  example  from  SuperBetter.  This 
solution  was  invented  by famous  game  expert  Jane  McGonigal*’”  to  help  people  cope  with 
stressful  situations  and build  resilience  through  a gameful  way  of living. 

You  will  also  see  a  similar  approach  to  daily  coaching  in the  BlueStar  sample  screens 

back in FIGURE  59. 

GAME 

215 

370  Pw 

TO DG TODAY 

Care  > 

340  PM 

WELCOME TO SUPERBETTER 

ACTIVATE  3  POWER-UPS 

3 

) 

Chug  a  Glass  of Water 
NEVER  DONE 

1») 

ss Got a Block? Walk  Around  It!  © 

Ge esd Yourself 

© 

Let Your  Hunger  Be Your  Guide  >)  14 
NEVER  DONE 

_  Human  Tag 
Ss: NEVER  DONE 

>) 

SuperBetter  is Strength 

AS min ” ont Leap 

=v 

S 

TS" ; Heart tMys self 

© 

® 

SuperBetter  helps  build  personal 
resilience:  the ability  to stay  strong, 
motivated,  and  optimistic  even  in  the 
face  of a tough  challenge 

IS sateen  see Awesome 

>) 

= 

Figure  64:  SuperBetter  health  resilience-building  app  daily  recommendations 

Cheating  Disincentives 

Cheaters  undermine  trust  in  any  system,  gamified  or  otherwise.  There  are  techniques  to 

minimize  cheating without  causing  too  much  collateral  damage  to honest  players. 

These  include: 

- 

- 

Increase  effect  level  required  to cheat. 

- 

Increase  complexity  of rewards  at higher levels. 

Reduce  value. 

- 

- 

- 

Reduce  award  value  of extrinsic  motivators. 

Reduce  award  value  for overly aggressive  behavior. 

Shift  from  extrinsic  to intrinsic  motivators. 

- 

Introduce  social  control. 

- 

- 

- 

Highlight  fake  accomplishments  publicly. 

Haveaname-and-shame  policy. 

Enable  user-to-user  reviews. 

216 

UX  MAGIC 

Social  controls  have  emerged  as  the  dominant  mechanism  in public  exchanges  and  gig 
economy  services  where  buyers  and  sellers  may  review  each  other  after  every  transaction. 
This  discourages  but  does  not  totally  remove  bad  actors  from  the  game.  It does  empower 
the  consumer  with  an  extra  level  of knowledge  before  making  a purchasing  decision.  This 
same  approach  is used by review  services  such  as  Yelp and TripAdvisor  to maintain  content 
quality. 

Shop  by  . 
category 

satiny  tee 

gundiniars 
mind 

A)  _gegres 

- 

Asreet 

Shop  with  confidence 

eSay  Money  Back  Guarantee 

eck. Learn more 

wugnerS01  ¢'s8*) 

Crewe me  Fee  @  Com 

Based 

© United States. wugrerS0!  has been an  eGay member  sce Oct 17. 2000 

Peedhack  ratings  © 

eeeee  75 

wn as he 

cow 

oo: 

oe: 

°  ho  Oe  ret 

eeeaen%  77 
aeeee  74 

aeenene 

Matemmem@eerms 

og  ## 

 @*¢#s###@ 

96 Fotowers  SO Revess  Mente  sroe  Oct 17.2000  —  Lneed  Sunes 

Figure  65:  Example  of social  policing  from  eBay 

The  social  control  process  can  be applied  in any publicly  gamed  experience  that  involves 

the  exchange  of virtual  or  real  capital  such  as  the  example  shown  in FIGURE  65  above  from 

the eBay auction  site. 

Gamification 

Gamification  is defined  as  the  utilization  of gaming  principles  in  a non-game  scenario”’. 

That  seems  like  a  simple  and  sufficient  explanation.  Unfortunately,  it is  not.  We  need  to 

decompose  this  definition  further  to clarify  its applicability  to IxD  practice. 

“Gaming  principles”  in  this  context  employ  the  motivational  targeting,  mechanics 
and behavioral  modeling  you just learned  about  in the previous  chapter  section.  Identifying 
which  gaming  principles  will  be effective  for an  implementation  of gamification  depends  on 
the following: 

The  relationship  between  the system  owner  and the game  player (user) 

Whether  participation  is voluntary  or  mandatory 

The  degree  of shared  benefit  between  the  system  owner  and the player 

GAME 

217 

An  obvious  power  imbalance  occurs  when  the  system  owner  is the  user’s  employer. 
In  this  situation,  the  gamification  implementation  exists  to  support  the  system  owner’s 
goals  and  employee  participation  is  rarely  voluntary.  One  specific  criticism  of enterprise 
gamification  includes  labeling  it as  a  technique  for  extracting  unremunerated  labor  from 
captive  employees”.  In  the  enterprise  and  eCommerce  software  domains,  the  system 
owner  has  an  underlying  financial  interest  separate  from  any  value  accrued  to  users  for 
participating  in the game. 

On  the  other  hand,  with  gamified  personal  fitness  and  health  applications,  usage 
is  voluntary,  and  the  issue  of  power  imbalance  is  typically  negated.  If the  gamification 
doesn’t  align  with  the  user’s  personal  health  objectives,  they will  rapidly  disengage  from 
it. However,  the  system  owner  will  still  have  a financial  interest  in the  result.  For  example, 

if a  mobile  health  solution  delivers  positive  patient  outcomes,  both  an  employer  and  an 

insurance  provider  can  benefit  from  reduced  costs.  This  is why businesses  may  absorb  the 

expense  of providing  health  maintenance  solutions  and  not  pass  the  direct  cost  along  to 

their  employees.  In  the  medical  and  health  software  domain,  game  theory  application  can 

deliver  a high-value  shared  result  for both  the user  and  system  owner. 

Now let’s unpack the meaning  of “non-game  scenario.”  The most  common  gamification 

deployment  configurations  are: 

1. 

Integrated  (inside  a unified  digital  product/service). 

2.  Hybrid physical  plus digital  artifact. 

3.  Content  independent  (user  defines  the  task for themselves). 

In  the  integrated  scenario,  both  the  targeted  task  and  the  game  experience 
synchronously  coexist  within  the  same  software  system.  Completing  the target  action  can 
be  recognized  and  rewarded  immediately.  A common  example  is  collecting  social  media 
“likes”  as  feedback  to  the  action  of posting  user-generated  content.  Another  example  is 
being rewarded  with a real-time  promotion  to a higher game  status  level  (e.g., silver  to gold) 
in a customer  service  application  as  a result  of quickly  resolving  a large backlog  of customer 
complaints. 

In  the  hybrid  scenario,  the  gamified  action  often  takes  place  asynchronously  in  the 
physical  world,  not  inside  the UX  itself.  Exercise  wearables  with  their  bespoke  mobile  apps 
are  a hybrid  example.  The  gamified  target  action  is to  have  the  user  run  farther  or  faster 
in  the  physical  world.  The  digital  interface  provides  a  companion  technology  capable  of 
tracking  progress  via sensor  data,  then  later  analyzing  it to provide  encouraging  feedback. 

218 

UX  MAGIC 

Another  hybrid  example  is a direct  sales  team  leaderboard  inside  a CRM  system.  This  kind 
of leaderboard  shows  the  quarterly  sales  staff  rankings  and  highlights  the  most  effective 
salesperson.  Direct  sales  activities  may  take  place  over  the phone  or  in person  at a business 
lunch.  For really big deals,  it might be on  the golf course.  Seriously!  The CRM  software  is not 
the  place  where  the  actual  work  sales  action  transpires.  The  CRM  system  is the  database 
where  the  incentivized  transaction  is retroactively  recorded. 

The  third  deployment  variation  is  when  gamification  is  content  agnostic.  In  the 

independent  scenario,  the UX designer  does  not  know  the user  task  in advance.  Tasks/goals 

are  defined  by the users  themselves  as  part of the software  setup  process.  Typically,  the user 

tasks  are  entered  into  a list widget  and  the  gamification  logic  has  no  real  understanding  of 

them.  The  marketed  purpose  of these  apps  is to  gamify  your  life,  at  least  to  the  extent  that 

life  activities  can  be  itemized  in a personal  chore  list.  FIGURE  66  displays  screens  from  two 

gamified  self-management  apps. 

Unlike  the  hybrid  (wearable)  scenario,  there  is no  sensor  data  available  to  track  real- 

time  progress  or  task  completion.  These  apps  reward  or  punish  user  behavior  regardless  of 

whether  or not  the claim  of completion  is truthful  or  timely. 

Beeminder 

EpicWin 

Press  penail  icon in  the tap lef to 
até  a  new  tame 

Tap  this  text  to  edit  Getaile 

Compiete 
rosette 

a tank  ty holding  om the 

Tap the dave to add ancther  quest 

wen 

Press  and held on »  task bo drag it 
te a new  position 

Strength 

Stamina: 

Go 

Intellect 

Spirit: 

eo 

Level  (0/1800): 

Move-Your-Rump 

Figure  66:  Personal  gamification:  user  specifies  the  tasks  and  rewards 

The  Beeminder  app  has  an  interesting  business  model.  The  user  enters  their  chore  list 
into  the  app.  If they  do  not  complete  the  chore  within  the  contractual  timeframe,  their 
account  is billed  $5 per  missed  deadline.  A deconstruction  of the  Beeminder  game  design 

GAME 

219 

indicates  the following  game  definition  decisions: 

Extrinsic  motivation—fear  of loss 

Intrinsic  motivations—mastery  and  autonomy 

Mechanics—achievement,  feedback  and  self-expression 

The  behavioral  model  used  in  this  application  is  known  as  operant  conditioning 
whereby  punishment  is  used  to  promote  behavior  change.  When  this  model  is  deployed 
clandestinely,  it is generally  considered  unethical.  However,  in  this  app  its  deployment  is 
overt,  and  participation  is voluntary.  An  example  of an  unethical  deployment  would  be to 
reduce  UI performance  speed  in flows  that  did not  optimize  the generation  of system  owner 

revenue,  thus  motivating  the user  to stay away  from  those  sections  of the service. 

EpicWin  is another  example  of a self-management  app.  It overlays  a role-playing  game 

(RPG)  on  top of a user-defined  chore  list.  It has avatars  that level  up as  a result  of completing 

to-do  list  items  along  with  simulated  battle  animations  where  your  chores  are  visually 

destroyed  upon  completion.  The  economy  includes  virtual  loot  you  collect  by completing 

chores.  The  rules  depend  on  the quest  narrative  assigned  to the chore.  The  game  mechanics 

include  ownership  (collections),  privilege  and  recognition. 

The  generic  nature  of content-independent  gamification  raises  a number  of questions 

with  regard  to  player  persona  accuracy—particularly,  what  behavioral  model  can  describe 

a persona  population  independent  of domain  content  and  context?  On the  other  hand,  there 

might  only be one  narrow  persona  type  that  would  find  the  EpicWin  premise  motivational. 
The  market  is probably  not  large.  So, if you  are  a UX consultant  and  offered  the  opportunity 
to  work  on  this  type  of gamification  deployment,  I recommend  that  you  take  your  fee  in 
cash  not  equity. 

The  SuperBetter  solution  described  in  the  previous  section  (FIGURE  64)  does  not  fall 
into  this  bizarre  deployment  category.  It  belongs  in  the  Hybrid  one.  In  SuperBetter,  the 
recommended  tasks  are  known  in advance  and  are  goal-specific.  The motivational  methods 
are  also based  on  a predefined  behavioral  model  for building  personal  resilience. 

System  Owner  Priorities 
The  combination  of  system  owner-user  relationship  and  deployment  configuration  is 
relatively  consistent  within  each  software  domain.  Enterprise  gamification  typically 
involves  involuntary  usage,  while  game  participation  in  the  other  software  domains  is 
voluntary.  TABLE  27 lists  some  typical high-level  system  owner  goals. 

220 

UX  MAGIC 

Domain 

Participation 

Deploy 

System  owner  gamification  goals 

Enterprise 

Involuntary 

Increase  productivity 

Digital  or 
hybrid 

. 

Provide  unremunerated  labor 

Relieve  boredom  in repetitive  tasks 

eCommerce 

Voluntary 

Digital 

Increase  consumption  (cart value) 

Increase  loyalty 

Increase  usage  frequency 

Increase  satisfaction 

Increase  loyalty 

Consumer 
Services  (e.g., 
Yelp,  PayPal) 

om 

Social  media 

Urgency, 
Recognition 

Fitness  and 
health  apps 

Urgency,  Sports 

Increase  user-generated  content  (UGC) 

Digital 

+ 

Increase  engagement/advertising  views 

Increase  user  base 

Increase  healthy  outcomes 
, 

Decrease  medical  costs 

Table  27:  Gamification  characteristics  across  software  industry  domains 

Secret  Sauce 

The  secret  sauce  recipe  for  IxD  game  definition  you  learned  in  the  previous  section  is 

identifying  the  behavioral  motivator  and  game  mechanic  pairings  that  will  increase  the 

frequency  of the  desired  user  action.  The  effectiveness  of  any  pairing  must  be  validated 

through  user  research  and  testing.  Don’t  guess  and  assume  you  are  right.  If the  motivator- 
mechanic  combinations  are  not  effective,  the  fanciest  game  implementation  with  clever 
rules, afun economy  and beautiful  graphics will fail. Ifthe motivator-mechanic  combinations 
are  persona-appropriate,  a  very  simple  implementation  of gamification  can  successfully 
facilitate  the system  owner  goals  and be accepted  by users. 

An  example  of  goal  to  motivator+mechanic  pairing  appears  in  TABLE  28  for  a  social 

network  service.  The  goals  are  extracted  from  TABLE  27  above. 

System  owner  goal 

Action 

Motivator 

Mechanic 

Increase  engagement  hours 

Upload  (video) 

Competition 

Table  28:  Goals  and  actions  with  their  related  motivators  and  mechanics 

GAME 

221 

The continuous  stream  of user-generated  content  (UGC) drives  the social  media business 
model.  If the  content  stream  is not  perpetually  refreshing,  there  is nothing  new  to  look  at 
and therefore  no  opportunity  to insert  advertising.  Social  platforms  contain  reward  systems 
to  motivate  content  production.  They  also  provide  both  quality  and  quantity  feedback  to 
the  posting  author.  Quality  is measured  by community  comments  and  reports.  Quantity  is 
measured  by the raw  number  of viewers  who  observe  a posting.  Without  this  feedback  loop, 
user  engagement  would  quickly  drop off.  If you  don’t  know  that  your  message  was  received, 
there  is little  incentive  to author  additional  messages. 

The  game  economy  and  rules  determine  how  the  game  is played.  The  game  economy 

and rules  are  also  a reflection  of system  owner  priorities. 

Measuring  game  progress  and  effectiveness  requires  performance  tracking  of 

individual  players.  It  also  requires  calculating  aggregate  measures  across  the  full  player 

population  to  determine  participation  patterns  and  enable  mechanics  such  as  status  rating 

and  ranking.  The  depth  and  invasiveness  of tracking  in gamification  is based  on  the system 

owner’s  budget.  Beyond  budget,  it is  only  constrained  by technology,  cultural  norms  and 

legal regulation. 

Presentation  and  Flow 

The  mechanics  included  in the  game  definition  imply both  visualization  and  flow patterns. 

These  requirements  will  affect  the  design  pattern  selection  of both  page  archetypes  and 

the  UI  widgets  embedded  in  them.  For  example,  in  a  social  media  service,  the  feedback 

mechanic  could bea simple re-posting  count  targeted  at the intrinsic  satisfaction  motivator. 
Alternatively,  it could be aggregated  into badge levels  on  a leaderboard  to target the extrinsic 
competition  motivator.  These  two  interpretations  of the  feedback  mechanic  would  not  use 
the  same  UI  widgets  or  semantic  grid  position  to  communicate  their  message.  Their  IxD 
visualizations  would  be  inherently  different  because  the  behavioral  motivators  they  are 
targeting  are  different. 

The leaderboard  screen  archetype  is the design pattern most  frequently  used to visualize 
game  progress.  An  enterprise  sales  leaderboard  is  shown  in  FIGURE  67,  and  personal 
leaderboard  examples  are  shown  in FIGURES  68A  and  68B. 

222) 

UX  MAGIC 

Vepepes 

@) si0s0 

@siizais 

g 98,923 

fagd fa 

r 

bag $74,556 

AS 

Figure  67:  Enterprise  sales  leaderboard  archetype  from  SFDC 

Direct  sales  representatives  work  within  a  gamified  compensation  system.  Their 
personal  income  is based  on  achieving  a  quarterly  sales  quota.  They  are  also  eligible  for 

bonuses  that  accelerate  if they exceed  their  quota.  This  model  of sales  incentives  predates 

the  digital  era.  Deconstructing  the  example  leaderboard  above  provides  several  clues  to the 

sales  compensation  plan rules  and the gaming principles  that  are  incorporated  within  it. 

This  leaderboard  contains  both  individual  rankings  on  the  left  and  aggregate  team 

performance  metrics  on  the right side. 

The  individual  rankings  leverage  the  extrinsic  motivators  of competition  and  status 

along  four  different  attribute  dimensions:  revenue,  deals,  customer  calls  and  tasks.  The 

tasks  and  calls  categories  quantify  how  hard  the  salesperson  is  working.  They  do  not 

indicate  whether  or not  any sales  were  completed.  The  revenue  and  deals  categories  measure 
progress  toward  the  system  owner’s  goal, which  is making  as  much  money  as  possible.  The 
two  team  collaboration  panels  (right-side  charts)  show  the  potential  deals  in the  pipeline. 
This  implies  that the sales  team  has a group  bonus  plan as well.  The lowest-performing  sales 
representatives  will be flagged  for failing to meet  the team  goal. This  places  social  pressure 
on  them  via  the  extrinsic  motivators  fear  of  loss  and  fear  of  punishment.  Visualizing 
progress  toward  the  quarterly  time  boundary  (both  right-side  charts)  is used  to implement 
the urgency  mechanic. 

The personal fitness  dashboard  shown  in Ficure  68a is primarily focused  on the intrinsic 
motivator  of mastery  in  achieving  the  performance  goals  represented  in the  gauge-style 
charts.  However,  the  introduction  of the  friend’s  leaderboard  widget  also  leverages  peer 

: 
: 

GAME 

223 

pressure  by constructing a social  competition. 

* fitbit 

| 

ae 1 

. ¢ o F 

r ~ 5-4 e  Q 

g e ; 

Figure  68a:  Example  of a  personal  leaderboard  from  Fitbit 

Two  things  are  missing  from  this  leaderboard:  a  clear  indication  of the  game  time 

boundaries  and  the  rules  for  total  point  accumulation.  Is  this  data  for  the  day,  week  or 

month?  Those  players  with  the  “No  recent  activity”  attribute  value  are  not  relevant  if the 

time boundary  is one  day, as  opposed  to an  entire  month. 

224 

UX  MAGIC 

+ 

fitbit 

-@0O 

U.F.OOOOH! 
You've  earned the 
Spaceshir:  badge 

WAP)  14000  Waders  floors  f's cheer you're  "Oo shen i  Shoes 
gay rn  a 

ta 

Sheet 

hee 

: 

Achievement 
mechanic 

Connection  mechanic 

Figure  68b:  Fitbit  mobile  leaderboard  and  notification  screen 

The  mobile  experience  provided  by  the  Fitbit  features  a  personal  leaderboard  as 

shown  in  FIGURE  68B.  Moreover,  the  badge  award  notification  screen  (right  side)  illustrates 

reinforcement  of the  achievement  game  mechanic.  The  prominent  placement  of the  social 

sharing buttons  activates  the connection  game  mechanic. 

The  three  previous  leaderboard  archetypes  fill  their  entire  screen.  However,  smaller 

leaderboard  widgets  are  often  embedded  into  transactional  or  social  UX  archetype 

pages  where  the  primary  user  tasks  are  actually  performed.  FIGURE  69  shows  a  few  small 

leaderboard  widgets  distributed  throughout  the LinkedIn  social  network  experience  design. 

The  overall  experience  contains  many  more  of these  leaderboard  widgets. 

GAME 

é 

225 

YOUR  UNKEDIN  NETWORK 

R Skills & Expertise 

Most  endorsed  for... 

980] User Experience 

FE) User intertace Design 

32 people  have endorsed  you for Design  Management 

Alex  Sorin  te 
Director,  User  Experience  Architect 

Richard  Hong  ss 
Cre!  Design  Anctutect  at SAP 

Janaki  Kumar  t= 
Head of Swampic  Design Services,  Amenca,  Design anc Co-innovation  Center at SAP 

BY)  Mark  Detweiler  1 

Figure  69:  Example  of leaderboard  widgets  used  in the  LinkedIn  social  network 

The  LinkedIn  game  currency  consists  of endorsements  and  connections.  Endorsements 

rely  on  the  reciprocity  mechanic,  and  connections  leverage  the  collection  mechanic. 

The  simple  display  of your  current  connection  count  juxtaposed  with  the  potential  global 

connection  count  plays  off the  extrinsic  motivators  of status  and  competition.  Its  intent  is 

to  encourage  you  to  connect  with  additional  network  members.  There  is an  overly  precise 

count  of 10,153,388+  potentially  relevant  professional  connections  within  the  leaderboard 
widget.  This  style of attribute  visualization  utilizes  the power  mechanic  from  the narrative 
category  to trick the user  into  trusting  the  system’s  accuracy.  This  and  other  techniques  for 
attribute  manipulation  are  covered  in the  upcoming  captology  section.  It is called  out  here 
as  an  example  of mixing  IxD  game  flavors  inside  the same  screen,  which  is not  uncommon. 

The  goal  of the  10,153,388+  attribute  manipulation  is to  motivate  the  user  to  seek  out 
additional  connections.  This  number  is not  accurate!  How  do I know  this  by glancing  at the 
screen?  My only relationship  with  LinkedIn  is as  a customer.  I have  never  worked  for them. 
The  plus  sign  after  the  big number  was  added  to  prevent  lawsuits.  It subtly  indicates  that 
this  is at best  a gross  overestimate  and  that  they cannot  stand  behind  this  number.  While 

226 

UX  MAGIC 

the  UX  profession  is rapidly  growing,  do you  believe  there  are  over  10M  people  in it today 
whom  they could match  me  with? 

Gamification  concepts  can  also  be  executed  within  a  conversational  experience.  This 
is demonstrated  in  FIGURE  70  where  a  chatbot  announces  the  reward  of points  (currency) 
inside  a conversation  snippet.  The chatbot  later  offers  the user  the opportunity  to exchange 
those  points  for physical  goods. 

 eenneneennemenmmmmnnmanat 

> 

mee  — 

e 

— 

|  BCerera wi F 

08 60 

;  < Home  (12) 

afc 

TOU  @arneu  25  porns  fron 

: 

: 

this purchase! 
Onty 

90 

|  Nick  you're  rockin’  it this 
month. 

. 

With  your  last  purchase  you 
earned  23 points. 

Putting  your  total at 77. 

Getting  really  close  to a new 
feward! 

Redeem 

ary 

Now 
OWN 

See  Rewards 

Earn  more  Points 

i 
} 

i 

. 
| 
. 

. 

; 
: 
7 

: 

See  My  Ports 
¢ 

My  Discounts  Earned 

eee 

You  earned  23 points  from 

Q  this  purchase! 

o 

| 

marinas  ecorenansninniruneni tina ansannnenancnee” 

Figure  70:  Gamification  embedded  in  a  conversational  flow 

Like  all  eCommerce  gamification,  this  chatbot’s  system  owner  goal  is to  motivate  the 
user  to  perform  the  buy action  as  frequently  as  possible.  The  first  action  available  in the 
embedded  menus  widgets  within  the  conversation  (center  and  right screens)  steer  the  user 
toward  purchasing. 

Analytic Attributes  (New) 

User  navigation  tracking  and  goal  progress  measurement  are  required  to  implement  the 
game.  Defining  which  actions  to  track  and  what  analytic  measures  to  follow  and  reward 
must  be included  in the game  definition.  However,  this part of the game  definition  must  also 
integrate  with  the  conceptual  model  grammar.  It is applicable  to the  object-action  matrix 
the object attribute  table  and the prioritization  matrix. 

* 

. 

GAME 

227 

Yes, you  heard  me.  We  need  to go back  to the bottom  framework  layer for a little  while. 

That  is how tightly game  theory fits into  the UX Magic  approach. 

The IxD conceptual  model  we  covered  in the grammar  chapter requires  a small  extension 
to support  gamification.  Three  classes  of attributes  were  previously  disclosed  as  part of the 
basic  conceptual  model;  entity,  status  and  state.  Gamification  requires  the  addition  of an 
analytic  attribute  class. 

The comprehensive  list of the four attribute  classes  becomes: 

1.  Entity definition  (data fields  to create  or  edit  the object); 

2.  Status  (available,  adopted); 

3.  State  (draft,  published);  and 

4.  Analytics  (frequency  & value  tracking)  <  for game  & data visualization. 

Analytic  attributes  contain  both  the  transactional  frequency  of targeted  actions-object 

pairs  (aka  tasks)  as  well  as  normalizations  for  calculating  the  aggregate  value  within  big 

data  populations.  Game  mechanics  choices  will  prescribe  how  these  attribute  values  are 

visualized.  Most  often  it will  be as  points,  badges  and  ranking  status  in a leaderboard.  The 

reward  accumulation  criteria,  constraints  and  the value  for each  action  are  specified  in the 

game  economy  and  rules.  Analytic  attributes  also provide  the content  for data visualization 

charts  and  graphs,  whether  used  as  part  of the  gamification  experience  or  independently 

for  a management  dashboard.  As  shown  in  many  of the  previous  screen  examples,  chart 

and  graph widgets  are  often  used  to visualize  game  progress  toward  personal  and business 

target  goals. 

From  Theory to Practice 

4mm MatchDog 

To illustrate  gamification  integration  at the CM grammar  layer,  let’s  return  to our  nonprofit 
MatchDog  UX service  design. Assume  the management  has  two  system  owner  goals: 

1. 

Increase  monthly  donation  value 

2.  Increase  monthly community  posting volume 

MatchDog  Conceptual  Model  Extension 
A  slightly  revised  object-action  matrix  is  shown  in  TABLE  29.  It  is  pivoted  to  elevate  the 

228 

UX  MAGIC 

posting  volume  business  goal.  The  CM  change  is that  “Stories/Posts”  has  been  promoted 
to  a full  object  instead  of being  treated  as  an  attribute  of the  People  object.  Refer  back  to 
the  discussion  of the  object-attribute  duality  if this  modification  is causing you  any mental 
whiplash.  (TABLE  6 in the Grammar  chapter  contains  the pre-gamification  original  CM.) 

The  target  action+object  pairs  for  the  gamification  are  highlighted  in  red.  They  are 

Donate  and  Share. 

Objects 

Donate 

Adopt 

Schedule 

Share 

Learn 

Cn  ee  a  eee 

Mik 
a a 

Table  29:  MatchDog  conceptual  model  gamification  target  actions 

Whenever a task  is gamified,  it should  be  reflected  in the  prioritization  matrix.  This  is 

indicated  in TABLE  30.  Gamification  should  only be applied  to  frequent-by-many  user  tasks 

in most  cases.  There  is no  reason  to invest  in the additional  design work  and  code  expense  to 

gamify a rare-by-few  task. 

Share  Stories  (dog & owner) 

Schedule  (meet  Dog) 

Frequent 
q 

Adopt  dog 

Learn  Schedule  (classes) 

Learn  Dog (breed  behavior) 

Surrender  Dog 

Rare 

Share  Owner  (profile) 

Learn  Organization  (about) 

Donate  Money  $ 

Schedule  (meet  Org) 

Financial 

$ 

Donate  Time  (volunteer) 

Table  30:  Prioritization  matrix  adjusted  for  gamification  goals 

Effective  game  measurement  requires  more  than  just counting  clickstream  instances  of 
the  Share  and Donate  buttons.  The  raw  data needs  to be converted  into  useful  measures  that 
track  both  the  overall  game  state  and  individual  player  activity.  Tracking  metrics  from  the 
game  definition  are  incorporated  into  the  conceptual  model  as  attributes.  These  analytic 
attributes  specify what  to track  as  well  as  how  to  aggregate,  summarize  and  normalize  the 
data  to  feed  the  game  rules  and  visualize  leaderboard  content.  TABLE  31  suggests  potential 
analytic  attributes  relevant  to gaming  the Donate  and  Share  actions. 

GAME 

229 

Donate+Money  Metrics  (monthly) 

Share+Story  Metrics  (monthly) 

User  average  donation  value 

User  donation  frequency 

User  maximum  prior donation  value 

User cumulative  lifetime  donations 

Population  average  donation  value 

Population  average  donation  frequency 

Population  average  uploaded  photos  per  post 

Population  average  cumulative 

lifetime  donations 

Population  average  cumulative  posting volume 

Table  31:  Gamification  analytics  to  facilitate  the  MatchDog  system  owner  goals 

The  Donate+Money  and  Share+Stories  pairs  will  each  require  instrumentation  and 

longitudinal  tracking  across  the  entire  user  population.  Some  CM  analytic  attributes  may 

not  be visible  to  players.  They  could  be  relevant  only for  system  administration  or  just  as 

input for the game  rules  and  economy. 

When  analytic  attributes  values  are  intended  to inform  and motivate  players,  they must 

be visualized  in the semantic  grid. The mechanics  used  for presentation  are  typically points, 

badges  and  status  levels.  The  leaderboard  archetype  and  widgets  patterns  are  the  most 

popular  in gamification.  However,  there  are  subtler  UX  patterns  that  can  be  accomplished 

via  notifications,  within  conversational  experiences  and  in  out-of-application  channels 

such  as  text  messaging  to keep users  engaged  and motivated. 

MatchDog  Game  Definition 
Now  that you have  seen  how to  represent  gamification  goals  and priorities  in the conceptual 
model,  let’s  return  to the game  definition  exercise  itself. 

There  are  many  creative  possibilities  for  MatchDog  gamification.  A  complete 
specification  will  not  be  offered.  Instead,  a  short  vignette  of  the  six  integrated  game 
definition  elements  will  reveal  one  possible  gamification  narrative  plot.  Feel  free  to  use 
these  ideas  in  your  parallel  practice  project  if you  choose  to  exercise  that  IDF-provided 

option. 

Appropriate  motivation-mechanic  combinations  include  the following: 

- 

- 

Belonging-Connection 

- 

Share  and post to the community  to support  and  encourage  others 

Love-Self  expression 

230 

UX  MAGIC 

- 

- 

Why your chosen  new  dog is the best  one  for you 

Your  appreciation  for the nonprofit  facilitating  the adoption 

+ 

Meaning-Narrative 

- 

Howthe  pet and  the MatchDog  organization  enhanced  your  life 

The  motivators  suggested  above  all  come  from  the  intrinsic  category.  Are  there  any 
extrinsic  motivators  that  could  be  effective  in  facilitating  the  system  owner’s  donation 
value  and  posting  volume  goals?  The  extrinsic  motivators  of competition  or  status  could 
be  applicable  for  donation  gamification.  The  extrinsic  motivator  of praise  paired  with  the 
recognition  mechanic  could  be used  to  honor  volunteers  on  the  organization’s  home  page. 
Targeting  extrinsic  motivators  for encouraging  pet story  sharing  seems  counterproductive 

upon  first  review,  but a pairing  might be possible  there  as well. 

The  Support  gamification  currency  would  be  real  money  and  real  volunteer  hours 

combined  with  virtual  status  through  recognition  (but  not  in  a  leaderboard,  because  that 

implies  competition).  The  Story-sharing  gamification  currency  could  be  the  real  number 

of  posts/month  and  virtual  Like  or  Favorite  counts  displayed  inside  the  feed  widget 

conversations  and privately  on  the user’s  profile  page. 

Every  gamification  goal  and  measurement  must  be  realistic,  or  users  will  not  engage. 

Users  cannot  be expected  to donate  or post UGC  once  a day at MatchDog.  Both  system  owner 
goals  specify  a  monthly  time  boundary  to  account  for  the  fatigue  factor.  A monthly  goal 
sets  a viable  timeframe  for  the  engagement  loop.  At  the  end  of each  month,  a  new  game 
round  can  begin  so  that  every  pet  adopter  has  the  potential  to  become  recognized  for  a 
visible  period. 

The  engagement  loop  definition  is  fulfilled  by happy  pet  owner  postings  serving  a 
referral  function  to  drive  newcomers  to  adopt  a  dog.  The  engagement  loop  should  not 
encourage  the same  user  to adopt hundreds  of dogs. The engagement  loop would  also  target 
post-adoption  donations  with  an  out-of-application  email  appeal  60 days after  dog delivery. 
The  primary  cheating  disincentive  was  handled  in the  prior  flow  chapter  by excluding 
people  with  a criminal  history  of animal  abuse.  Additional  cheating  disincentives  would  be 
included  in the AI matching technology.  One example  is checking that auser’s  stated  address 
is actually  a house  versus  an  apartment  if the  user  claimed  they  lived  in  a  single-family 
dwelling  with  a yard.  Another  is checking  that  the  name  and  address  the  user  provided  is 
not  affiliated  with  a dog-breeding  business. 

GAME 

250 

Practical  Ethics  Check 
Would  it be ethical  to gamify the  adoption  flow? 

In  my  opinion,  it  would  be  not  only  unethical  but  also  stupid.  It  would  be 
counterproductive  for the organization  to trick people into taking a dog if they are  not  ready. 
It would  also  be malicious  to pair a potential  owner  witha  dog unsuitable  to their  lifestyle. 

The  result  of this  inappropriate  gamification  would  be: 

Increased  cost  (dog returns  and  lawsuits). 

Deceased  owner  satisfaction. 

Negative  publicity. 

Compromising  the  organization’s  mission. 

One  negative  story  posted  to  the  community  page  could  destroy  the  effectiveness  of 

providing  an  embedded  social  experience.  That  would  just  be  collateral  damage.  More 

importantly,  gamifying  the  adoption  process  itself  could  destroy  the  system  owner 

organization’s  credibility  and put them  out  of business. 

Think  long  and  hard  about  what  you  choose  to  gamify.  Gamification  should  create 

mutual  value  for  the  user  and  the  system  owner.  Ethical  transgressions  in  the  game 

definition  will  come  back to bite you.  Please  refer back to the  $40M fine T-Mobile  had to pay 

when  they  inserted  the  fake  ring tones  in  “hundreds  of millions”  of non-connecting  calls 

described  at the beginning  of this  chapter  as  the  kind  of hall-of-shame  example  you  don’t 

want  to be associated  with. 

Process  Check 

The full IxD game  theory infrastructure  is leveraged  in gamification.  It requires  all six game 
system  definition  elements.  The  checklist  appears  in FIGURE  71  below. 

232 

UX  MAGIC 

wv  1. User  Tracking 

VY  2. Behavioral  Modeling 

VY  3. Motivational  Targeting 

v  4. Game  Definitions 

Mechanics 

wv  Economy 

w  Rules 

w  Time  boudaries 

wv  Engagement  loop 

¥  Cheating  disincentives 

Figure  71:  Infrastructure  and  game  definition  elements  used  in  IxD  gamification 

The  other  IxD  game  theory  flavors  may  omit  some  of these  process  steps  but  not  the 

same  ones.  They will  also be shown  to use  some  of them  differently  in practice. 

Maturity 

From a historical  perspective,  the  hype  surrounding  gamification  has  abated  because  the 

majority of early digital implementations  failed.  Expectations  in the early days were  inflated, 

andthe predictable crash-and-burn  period followed.  The failure  root cause  was  (and remains) 

the premature  focus  on  creating  a clever  game without  validating  the behavioral  motivators 

and  selecting  suitable  mechanics  to  incentivize  the  target  personas  and  behavioral  change. 

The  secondary  failure  causes  include  inappropriate  scenario  selection  and  unethical 

deployments  that backfired. 

Gamification  may  be  emerging  onto  the  plateau  of  productivity  as  defined  by  the 
ubiquitous  Gartner-style  maturity  graph  that  I mocked  up  for  Figure  72.  The  date  axis  is 
left  unlabeled  intentionally.  The  pros  and  cons  are  better  understood  now  than  they were 
a decade  ago,  and  there  are  skilled  practitioners  today,  as  demonstrated  by the  successful 
examples  documented  throughout  this  chapter. 

GAME 

233 

Peak  of inflated 
expectations 

2 
F 
= 
> 

Technology 

trigger 

Gamification 

Plateau  of 
productivity 

Slope  of 
enlightenment 

Trough  of 
disillusionment 

Maturity 

Figure  72:  Analysis  of gamification  maturity  as  an  IxD  practice 

My  own  point  of view  is that,  while  still  relevant,  gamification  will  remain  the  least 

desirable  flavor  of IxD-applied  game  practice.  The  approaches  covered  in the following  two 

sections  will  illustrate  where  the  other  flavors  may have  greater  potential. 

Official  Critique 

Many  criticisms  of gamification  can  be found  in the  HCI  literature.  The  main  ones  are  that 

gamification  is: 

Not  systemic  (merely  an  add-on  to the  experience). 

- 

Overly reward-oriented  (not competency-based  like  a true  game). 

Not  user-centric  (particularly  in the  enterprise  and  eCommerce  domains). 

Pattern-bound  to a set  of over-used  mechanics  such  as  points  and badges. 

Used  to extort  uncompensated  labor  from  employees. 

Sebastian  Deterding,  one  of  the  leading  experts  in  the  field,  uses  the  expression 
“chocolate  covered  broccoli”  2?  to  indicate  his  distaste  for the friction  caused  by overlaying 
game  mechanics  on  top of work  activities. 

Take  Responsibility 
With  AI  and  big data,  we  now  have  more  precise  tools  for  constructing  behavioral  models 

234 

UX  MAGIC 

than  we  had  during  the  initial  wave  of gamification  hype.  The  HCI  community  also  has  a 
better  understanding  today  of what  an  appropriate  and  ethical  deployment  scenario  looks 
like.  But...  most  business  owners  do  not.  Therefore,  UX  leaders  need  to  take  responsibility 
for steering  their  employers  and clients  away  from  potentially  dangerous  and  inappropriate 
gamification  implementations. 

Gameful  IxD 

There  is no general agreement  on the dividing line between  gamification  and gameful design 
within  the  HCI  community.  A wide  range  of case  studies  has  been  compiled  in the  676-page 
volume,  The Gameful  World},  assembled  by Waltz  and Deterding  (2014).  The common  ground 
most  experts  will  agree  on  is that  these  terms  are  not  synonyms. 

The reference  domain  also influences  the perspective  on what constitutes  “gamefulness” 

in  software.  An  example  of  “gamefulness”  in  educational  software  is  converting  a  math 

lesson  into  a computer  game.  Completion  of the  game  corresponds  with  student  mastery 

of  the  material.  The  desired  outcome  is  knowledge  transfer,  not  work  production.  The 

education  use  case  can  be categorized  as  a pure  game,  as  was  illustrated  in the  introductory 

FIGURE  57  diagram. 

Gameful  IxD  is  our  second  applied  game  theory  flavor.  Technically,  it  utilizes  the 

same  behavioral  model  for  all  users  to  incentivize  task  completion  inside  an  actual  game 

experience.  Gamefulness  implementations  transport  the  conceptual  model  grammar  into  a 

parallel  universe. 

The  operational  definition  we  will  use  within  UX Magic  is: 

Gameful  IxD  substitutes  an  interactive  game  as  a proxy  experience  for  completing  a 

business  or personal  task. 

On the surface,  a gameful  experience  looks  like a digital puzzle.  It presents  a set of proxy 
objects  and  actions  that  are  visualized  and  manipulated  within  an  actual  game  experience. 
However,  these  proxy  actions  and  objects  map  to  the  real  functional  task  content  and 
steps.  This  approach  can  offer  a mentally  engaging  alternative  to  a  routine  work  activity. 
More  importantly,  it can  mask  barriers  in  the  core  task  that  inhibit  user  performance  by 
substituting  a game  skill  for a business  or  interpersonal  social  skill. 

One  game  engagement  loop  cycle  usually  corresponds  to  the  execution  of a  sub-task. 

The  game  ends  when  the full transactional  task is finished. 

FIGURE  73  illustrates  a  clever  perspective  on  the  difference  between  gameful  IxD  and 
classic  gamification.  Take  the  mundane  business  task  of  filling  out  an  expense  report. 

GAME 

235) 

Classic  gamification  might  add  badges  and  levels  to  reward  employees  for  submitting 
expenses  in  a  timely  fashion.  A public  leaderboard  would  be  constructed  to  leverage  the 
competition  motivator.  The  operational  task  UX  would  continue  to  utilize  a  conventional 
table  widget  to  capture  expense  data  entry  line  by line.  Gamification  would  not  change  the 
underlying  application  GUI.  The  supplemental  gamification  is just pasted  on  top. 

In  gameful  IxD,  the  core  GUI  is  replaced  within  a  proxy  game.  One  possible 
implementation  would  be  to  invent  a  puzzle  similar  to  the  famous  shape-manipulation 
game  Tetris. 

Legacy  form-based  time 
recording 

Tetris  game 

Gameful  expense  report 
rp  htts  eowenaeesosqquasisenecunsmanninpinasmanenenenssts 

Figure  73:  Creativity  technique  proposed  by J.  Kumar*4 

The  expense  objects  would  be  represented  as  color-coded  shapes  that  must  fit tightly 

into  an  organized  set  of containers,  each  representing  a  day.  Placing  one  puzzle  shape  is 

equivalent  to entering  a single  expense  line  item.  When  all shapes  are  in their  final  location, 

the  game  ends.  Game  termination  then  invokes  the  proxy  “submit”  action,  which  places 

the expense  report  into  the management  approval  queue.  The management  UX can  look like 

a traditional  tabular  report.  It does  not  need  to mirror  the colorful  puzzle  from  which  it was 

derived. 

An  alternative  gameful  IxD  concept  could  represent  the  expense  process  as  a  card 
game  where  you  deal  the  expense  items  into  piles to  make  a hand.  With  either  concept,  the 
artificial  challenge  of puzzle  completion  has the potential  to turn  a mundane  and frequently 
postponed  task into  an  engaging  one.  The  engagement  only needs  to be effective  for a short 
period.  This  is not  a  task  that  users  perform  daily.  Modeling  the  puzzle  after  an  existing 
game  is just one  brainstorming  technique.  You  could  invent  a totally new  game  concept  that 
has  no  precedent  in either  the  digital  or  analog  world.  Creativity  is an  unrestricted  asset  in 
gameful  IxD. 

Let’s  push  this  use  case a little  harder  in order  to test  the  boundaries.  The  line  between 
gameful  IxD  and  classic  gamification  would  be  blurred  if the  puzzle  game  contained  a 
departmental  leaderboard.  The  introduction  of a leaderboard  repositions  this  concept  as  a 

236 

UX  MAGIC 

multi-flavored  dish of ice cream.  With  the leaderboard  included,  it is neither  purely gameful 
IxD  nor  gamification. 

Are  two  scoops  better  than  one  for this  use  case? 
If you  wish  to  stay  entirely  in the  gameful  IxD  camp,  the  answer  is no.  This  is because 
“samefulness”  theory  relies  entirely  on  intrinsic  motivation.  The  leaderboard  archetype 
screen  is associated  with  the extrinsic  behavioral  motivator  of competition. 

This  is not  a subtle  difference.  It is  a systemic  one  with  structural  implications. 

Structural  Differences 

Gameful  IxD  differs  from  classic  gamification  in several  significant  ways: 

1.  The  game  is a substitute  experience  (not an  add-on). 

2.  Only intrinsic  motivators  are  relevant. 

3.  Self-determination  theory is the only behavioral  model. 

4.  It does  not have  to be fun to play. 

Meaning  and mastery  are  the most  applicable  motivators  for gameful  IxD, though  other 

intrinsic  motivators  could  apply. 

Self-determination  theory”  focuses  on  humans’  inherent  growth  potential  and  innate 

psychological  needs.  It  postulates  that  maximum  human  motivation  and  engagement 

occurs  when  people  experience  a  boost  in  their  feelings  of  competence,  autonomy, 

belonging  and  curiosity.  It  also  stipulates  that  the  result  of  the  experience  must  yield  a 

valuable  and  recognized  user  benefit.  Therefore,  the  “game”  must  be focused  on  fulfilling  a 

clear  functional  user  need. 

Note  that  competence,  autonomy,  belonging  and  curiosity,  which  are  the  foundation  of 

self-determination  theory,  are  also  intrinsic  motivators  in applied  game  theory. 

The  gameful  experience  does  not  need  to  be entertaining,  fun  or  playful.  It only needs 
to  deliver  an  increasing  sense  of competence  as  the  engagement  loop continues.  However, 
if the  user  cannot  complete  the  game,  then  their  sense  of satisfaction  will  decline,  and  the 
functional  task-completion  goal will  fail. 

User  Centricity  Criteria 

In gameful  IxD, the user  may or may not be the system  owner.  Like gamification  deployment, 
if the underlying task is a business  or social  one,  the user  is technically not the system  owner. 

GAME 

237 

In personal  applications  such  as health  and fitness,  they still  are. 

However,  a  totally  user-centric  perspective  must  be  maintained  in  the  gameful 
implementation.  For a proxy  game  to have  any chance  of success,  it must  meet  the following 
criteria  from  the user’s  perspective: 

It must  align with  a clear  and agreed-upon  ulterior  purpose. 

- 

Does  not  hide  the  transactional  goal. 

User  participation  is voluntary  (like an  entertainment  game). 

The  task content  must  be integrated  into  the game. 

The puzzle  challenge  must  be inherent  in the pursuit  of the task goal. 

Game  design  facilitates  the  user  activity  and  does  not  make  it materially  harder  to 

complete. 

The  objective  for the proxy  game  experience  is to introduce a skill-based  challenge  that 

results  in accomplishing  the desired  functional  task.  Poor  game  usability  or  the lack of user 

agreement  with  the ulterior  purpose  will  result  in rapid disengagement. 

Litmus  Test 

In the  gameful  expense  report  concept  introduced  above,  one  of these  user-centric  criteria 

is at  risk.  This  is the  voluntary  participation  criterion.  In  order  to  meet  this  criterion,  the 

puzzle  experience  must  be optional.  Its  deployment  must  be offered  in parallel  to the legacy 

expense-reporting  system.  Forcing  an  employee  to  solve  a puzzle  in order  to  receive  travel 

reimbursement  funds  at the least would  raise  a cultural  objection  from  Human  Resources.  In 

the worst  case,  it could  contain  legal landmines. 

You will see  that most  gameful  IxD  deployments  are  offered  as  an  alternative  experience. 
Be mindful  of the business  model  when  determining  whether  or not  this  game  theory flavor 

is suitable. 

The  Inherent  Tension 

The inherent  design challenge  in Gameful  IxD is not the puzzle itself. The technical  challenge 
lies  in the psychological  tension  between  two  competing  UX goals: 

- 

- 

Instrumental  goals—leading  to task completion 

Experiential  goals—used  to maintain  motivation 

238 

UX  MAGIC 

The  UX  patterns  and  flows  supporting  both  goals  compete  for  the  user’s  cognitive 

resources. 

The  lower  3  IxD  framework  layers  focus  on  grammar,  visualization  and  flow.  They 
share  the  prime  directive  of minimizing  cognitive  load.  Substituting  a game  experience 
for  a traditional  GUI  introduces  an  artificial  mental  challenge  that  will  increase  cognitive 
complexity.  The  experience  ROI  is  only  achieved  when  the  motivational  impact  of  the 
“samefulness”  adds  more  value than  the complexity  it introduces.  The net task performance 
must  be positive,  or  the  game  substitution  has  not  fulfilled  either  the  user  or  system  owner 

objectives. 

Process  Check 

The  complete  applied  game  theory  infrastructure  can  be utilized  in gameful  IxD,  but  there 

are  differences  in  comparison  to  classic  gamification.  It also  requires  all  six  game  system 

definition  elements,  but  in this  flavor  the  result  is an  actual  game.  The  checklist  summary 

for gameful  design  is shown  in FiGuRE  74 below. 

wv  1. User Tracking 

?  2. Behavioral  Modeling 

aiea 

?  3. Motivational  Targeting 

+ Only self-determination  theory 

ya 

wv  4.Game  Definitions 

Mechanics 

Ww  Economy 

~  Rules 

wv  Time  boudaries 

wv  Engagement  loop 

?  Cheating  disincentives 

Figure  74:  Infrastructure  and  game  definition  elements  used  in gameful  design 

The  steps  and  order  in  the  checklist  remain  the  same.  However,  in  practice  there  are 

some  technical  differences  within  the process  steps  themselves. 

The most  important  difference  is the approach  to behavioral  modeling  and motivational 
targeting.  The  premise  of  gameful  design  is  that  self-determination  theory  is  the  sole 
behavioral  model.  That  model  and  the  intrinsic  motivators  it targets  are  assumed  to  be 
universal  to  all  human  beings.  This  reduces  the  necessary  software  instrumentation  to 
only the performance  tracking category.  Game  play and progress  must  be measured,  but no 
proactive  surveillance  is required  to get inside  the user’s  head before  the game  can  begin. 

GAME 

239 

The  cheating  disincentive  element  may  also  be different.  From  an  external  perspective, 
the  underlying  transactional  system  will  contain  security  measures  to prevent  cheating.  In 
our  expense-reporting  use  case,  the  existing  software  system  would  check  for  fraudulent 
or  non-reimbursable  expense  items.  This  logic  would  already  exist  in the  legacy  code.  In 
addition,  since  only intrinsic  motivators  apply there  is little  incentive  to cheat  yourself. 

Return  on  Investment  Risk 

Gameful  IxD  is by far the  most  difficult  and  expensive  UX  approach  to execute  successfully. 
If you  are  starting  from  scratch,  the  necessary  R&D  budget  can  easily  be  double  that  of a 
traditional  product  experience implementation.  This is because it will includethe  engineering 
cost  of implementing  the core  transactional  application  logic and also the design  and coding 

cost  for  a complete  game  experience.  If its deployment  is not voluntary,  then  it also  includes 

the  development  cost  of a parallel  traditional  GUI,  too,  so  the  proxy  game  variation  is not 

forced  upon  all users. 

An  additional  budget  consideration  is  that  the  graphic  design  and  animation  quality 

required  will  likely be very high,  similar  to commercial  electronic  games.  Without  this  level 

of graphic  precision,  users  may not  engage. 

Unfortunately,  a gameful  IxD  approach  may  be  suggested  as  the  salvation  for  a legacy 

system  with  an  underperforming  UX.  This  scenario  is a  super-high-risk  variation  of the 

lipstick-on-the-pig  assignment.  It may be doomed  to failure  in advance.  You  can’t  use  game 

theory to bring a dead  pig back to life. 

Assuming  the  gameful  retrofit  passes  the  appropriateness  and  ethics  tests,  there  are 
some  cost  savings  to  be  found  in  the  legacy  overlay  scenario.  The  good  news  is that  the 
implementation  cost  is only for  anew  front-end  gameful experience.  Another  cost  advantage 
is that,  since  the  behavioral  models  and  motivators  are  predefined,  less  user  research  is 
required  upfront  than  with  the other  applied  game  theory flavors.  The post-design  usability 
validation  costs  and  risks  are  the  same.  The  bad  news  is that  the  legacy back  end  will  likely 
limit  some  of the more  creative  approaches  for puzzle proxy  objects  and actions. 

Bottom  Line 
Gameful  IxD is difficult  to execute  successfully  from both  a UX and engineering  perspective. 
However, when it works the result canbe magical. To go down this path requires an investment 
in game Jedi graduate school.  The content  offered  in this section  is just an introduction,  nota 
certification  to open  shop as  a game  designer. 

240 

UX  MAGIC 

Captology 
Do you  strive  to  avoid  bias  in the way  content  is presented  within  the products  and  services 
you  design? 

If so, your heart  is in the right place.  However,  close  inspection  of every  communication 
artifact  indicates  that  information  presentation  is  always  biased  in  some  way.  It may  be 
intentional  or  unintentional.  Even  Al-generated  content  contains  bias  inherent  in  the 
underlying  algorithms  and  training  data  set. 

Every  software  implementation  contains  an  inherent  point  of view  that  manifests  in 
the  way  information  is  prioritized,  organized  and  presented.  Information  presentation 
bias  can  only be managed;  it can’t  be  eliminated.  When  the  bias  is intentional,  it generally 
manipulates  information  presentation  to  support  system  owner  goals.  This  presentation 

can  be harnessed  for the  user’s  benefit  or  unfortunately  leveraged  against  them.  In the  IxD 

vernacular,  this  is  the  difference  between  “white  patterns”  and  “dark  patterns.”  White 

patterns  provide  transparency  of purpose  and  algorithmic  assumptions  while  aiming  to 

deliver  user  value.  Dark  patterns  drive  the  experience  in  the  opposite  direction  through 

trickery  and  deceit. 

Persuasive  design  is  not  officially  considered  a  branch  of  applied  game  theory  in 

HCI,  but  I think  this  is  an  oversight  that  will  eventually  be  corrected.  Today,  it  is  more 

closely  associated  with  the  fields  of behavioral  economics,  social  psychology,  marketing 

communications  and  political  media  (aka  propaganda).  It takes  advantage  of the  fact  that 

humans  are  influenced  by the  presentation  and  timing  of the  message  in  addition  to  the 

content  it contains. 

In  practice,  captology  utilizes  a  subset  of  game  theory  principles  to  motivate  and 
manipulate  user  behavior.  Particularly  on  the  Internet,  technology-driven  persuasive 
manipulation  is ubiquitous  and  at  a  degree  of personal  targeting  that  was  not  previously 
possible  through  television  and  print media. 

At the beginning  of this  chapter,  I identified  ethical  issues  that  may  emerge  when  game 
theory  is utilized  within  IxD.  That  warning  merits  reinforcement  again  here  because  the 
techniques  that  follow  are  among  the  most  effective  and  subtle  forms  for  guiding  user 
interaction.  They  attempt  to  gain  user  trust  and  then  manipulate  that  trust  to  achieve  a 
behavior  change  that  may  or may not  have  fair value  to the user. 

Definition 

Computers  as  Persuasive  Technology  (Captology  for  short)  emanated  from  research 

GAME 

241 

conducted  by B.J.  Fogg  at  Stanford  University.  It is well  documented  in  his  seminal  book 
Persuasive Technology:  Using Computers  to Change  What We Think and Do’. 
The beginning  of this 
research  corresponded  with  the  advent  of personal  computers,  but  it rapidly  accelerated  in 
importance  with  the introduction  of the consumer  Internet.  Fogg’s definition  for persuasion 
is “an attempt  to change  attitudes  or behaviors  without  coercion  or deception.” 

The without  coercion  part of the definition  is important.  Ransomware  may be an  effective 
way to change user  behavior,  but it is  a dark pattern  where  the change  is motivated  by threat 
of harm.  It therefore  falls  outside  of both  captology  and  this book. 

Principles  and  Assumptions 

Captology  theory  starts  with  a  set  of assumptions  regarding  how  to  motivate  behavioral 

change.  It also  includes  principles  for ethical  application  and  adding user  value. 

These  assumptions  include  that: 

Information  technology  is never  neutral. 

- 

People want  their world  view  to be organized  and consistent. 

There  are  both  direct  and  indirect  routes  to effective  persuasion. 

Persuasion  may  need  to be incremental. 

The  principles  for noncoercive  deployment  include  that  persuasive  systems  should  be: 

Clear  in disclosing  bias  (in purpose  and  algorithms). 

Unobtrusive. 

Useful  (provide  user  value). 

-  _ Easy to use. 

Collectively,  these  assumptions  and  principles  help  ensure  success  in  every  captology 
implementation.  When  one  is  ignored  or  contradicted,  the  risk  of  failure  increases 
exponentially,  just like cognitive  load  in a sparse  conceptual  model  grammar. 

Digital Advantages 
Digital  technology  has  multiple  advantages  over  human  actors  in  its  ability  to  motivate 
individual  behavior  change.  Technology  advantages  include  being: 

242 

UX  MAGIC 

Persistent; 

Ubiquitous; 

Anonymous; 

Multi-modal; 

Scalable  (handle  huge amounts  of information); 

Quantifiable  (for model  building);  and 

Context-aware  (capable  of continuous  surveillance). 

Mobile  phones  are  a  particularly  powerful  platform  for  persuasion  delivery.  They 

embody  all  of  the  technical  advantages  listed  above.  They  are  omnipresent  and  can  be 

contextually  aware  though  sensor  and  GPS  data  at  all  times.  Most  importantly,  mobile 

devices  can  make  persuasive  suggestions  at the most  opportune  time  (the trigger  point)  for 

the  user  to  take  advantage  of them.  The  major  mobile  platforms  also  benefit  from  a  trust 

halo  effect  because  smartphone  owners  usually  have  an  empathic  relationship  with  their 

personal  devices.  Often,  they  spend  more  time  interacting  with  their  phone  than  they  do 

with  other  humans.  Smartphones  have  definitely  moved  our  relationship  with  technology 

from  “Tool  to Partner”  as  Jonathan  Grudin  describes  in his book  on  the history  of HCI’. 

The  Foursquare  City Guide  app  shown  in FIGURE  75  is a context-aware  mobile  persuasive 
recommendation  system.  It provides  information  about  restaurants  and where  your  friends 
are  or have been. 

FOURSQUARE 

CITY  GUIDE 

243 

Discover  more 

NG THIS 

GAME 

Rubirosa 

235  Mulberry  St  (btwn  Prince  &  Spring  St) 

$$ 

Open  until  11.00  PM 

Pizza  Place, 

Italian  Restaurant 

(212)  965-0500 

My Saved  Places 

My Liked  Places 

Q 

== 

= 

GPS  data  from  user’s  phone 

GPS  data  from  other  people’s  phone 

Figure  75:  Foursquare  uses  location  data  to  feed  captology  principles 

Foursquare  uses 

sensor 

data  from  multiple  phones  for  making  relevant 

recommendations. 

Facilitated  Mediation 

While  digital  technology  has  many  advantages,  the  combination  of  digital  persuasion 

blended  with  a human  coach  is also  a popular  and highly  effective  option.  This  combination 

is frequently  encountered  in weight-loss  applications.  Incorporating  technology-facilitated 

mediation  with  a professional  coach  changes  the  behavioral  dynamics  for both  the  system 

owner  and  the  end  user. 

In  this  hybrid  configuration,  both  the  interaction  dynamics  and  the  business  model 

change  as  follows: 

System  owner  goals 

- 

- 

- 

-~ 

Reducing  the customer  drop-off  rate. 

Increasing  the price point and value  proposition  for the service. 

Persuasion  can  be tailored  beyond  algorithmic  behavioral  models. 

The human  coach  can  collect  additional  data  to improve  the models. 

End  user  value 

- 

The  empathetic  relationship  with  the  coach  can  be  stronger  than  with  the 

244 

UX  MAGIC 

technology. 

- 

- 

Results  are  experienced  more  quickly  because  of the  additional  personalization 

provided. 

The  social  game  rules  and team  effect  provide  better  emotional  support. 

Note  that  all of these  changes  financially  benefit  the  system  owner.  They  also  increase 

the  system  owner’s  operational  cost  to  pay  the  extra  salaries  for  the  human  coaching 

element.  FIGURE  76  shows  an  example hybrid persuasion  approach  implemented  in the Noom 

weight-loss  application.  Is Chelsea,  the conversational  experience  displayed  in the far-right 

screen,  a person  or  an  AI? You  might  not  be  able  to  tell  for  sure  until  you  have  a telephone 

conversation.  In this  example,  I trust  (aka have been  persuaded)  that  she  is human. 

dresenberg00? 

@gmail_com  tp] 

Your  course  is  developed  by world-class 
doctors  and  psychologists 

Dr.  Andreas  Michaelides,  PhD 

&  is  6 published  psychologist  with 
over  a  15 years  of experience  in 
behavior  change 

Dr.  Kit  Farr,  M.D,  was  trained  at 
ge  Harvard,  Yale  and  Oxford,  and  has 
deep  experience  with  health  data 

Dr,  Tatiana  Toro-Ramos,  PhD 

A  is  a clinical  researcher 

specializing  in  Human  Nutrition 

A  Hi, welcome  to Noom! Fim here to 

connect  you with your goal specialist 

3.  Design  your  big  picture 

4.  Get  ready  to  meet 
your  frenemy 

5.  Start  eating  less  dense 

6.  Test  your  knowledge 

Figure  76:  Human  coach  embedded  into  the  digital  persuasive  experience 

You  can  see  other  attempts  at  persuasion  in  the  first  two  screens.  Screen  one  is 
attempting  to  convince  you  that  their  weight-loss  method  is scientifically  grounded.  The 
scientific  proof offered  are  the  endorsing  doctor  names.  Presumably,  these  experts  are  real 
and  on  staff or consultants. 

The  sole  purpose  of this  reputation  screen  is to  achieve  credibility  in  the  eyes  of the 

viewer.  Which...  leads  us  precisely  to the next  topic. 

Credibility  Test 
Achieving  perceived  credibility  in the eyes  of the user  is the primary  obstacle  in initiating 

GAME 

245 

a persuasive  engagement  of any  sort.  To  accomplish  this,  the  user  must  be convinced  that 
the  product  or  service  is both  trustworthy  and  expert  in the  area  of advice  it offers.  These 
two  dimensions  are  affected  by a number  of cultural  assumptions  and  marketing  factors. 
Moreover,  within  IxD  they are  also  impacted  by UX  quality,  content  accuracy  and  company 
branding.  The  simple  formula  is reflected  in FIGURE  77. 

Perceived 
Trustworthiness 

-- 

Perceived 
Expertise 

: 

os 
mae 

Perceived 
Credibility 

etd 

Visual  design  quality 
& 
Usability 

Brand 
& 
Recommendation 

Figure  77:  Formula  for  perceived  credibility 

Perceived  credibility  is the  aggregate  of the  four  types  of believability  listed  in TABLE 
32.  All  of them  influence  a user’s  willingness  to  trust  and  engage  with a digital  artifact  or 
service  offering. 

Type 

Basis  of believability 

Table  32:  The  four  types  of credibility 

Surface  credibility  is  a  dimension  closely  linked  to  UX  design  quality.  Low-level 

instances  of UX  sloppiness  such  as  poor  screen  fit and  finish  impact  credibility.  If the fields 

in an  EMR  screen  are  not  properly  aligned,  why would  a doctor  assume  the  medical  data  is 
accurate  or  the  medication-dosing  algorithm  is calculating  correctly?  In the  doctor’s  mind, 
it is the same  coding team  that  implemented  both  form  and function. 

There  are  also  high-level  UX  failures  where  the  graphic  media  does  not  match  the 
message.  Once  again referencing  the medical  domain,  using cartoon  characters  in the visual 
design  of a website  for adult  cancer  patients  will  reduce  its perceived  credibility.  Any cancer 
diagnosis  is serious,  and  the  patient  website  is expected  to have  a professional  personality 
that  respects  this. 

Presumed  credibility  often  comes  from  credentials,  licenses  and  degrees  that  suggest 
a  predetermined  level  of competence.  This  was  demonstrated  in  the  endorsement  screen 
in  FIGURE  76  above.  We  assume  every  one  of those  doctors  did  well  in  medical  school.  An 
example  of presumed  credibility  in product  design  is that  you  expect  the  GPS  in your  new 

246 

UX  MAGIC 

car  to be preloaded  with  current  maps,  so  you  don’t  test  that  assumption  before  purchasing. 
Reputed  credibility  is mostly  the result  of marketing  and professional  expert  reviews.  It 
also  comes  in the  form  of user-generated  social-peer  rating  systems.  These  rating  systems 
were  previously  covered  in the  game  definition  step  focused  on  minimizing  cheating.  Low 
social  reviews  on  eBay reduce a seller’s  or buyer’s  reputed  credibility. 

Earned  credibility  is the dimension  that drives  sustained  engagement.  Yelp, for example, 
is continuously  trying  to  persuade  its viewers  that  the  reviews  and  information  it provides 
are  accurate  and  valuable.  If it failed  to  do  so,  like  any  other  referral  service  (digital  or 
analog)  it would  go out  of business.  Per the most  recent  publicly  available  information,  Yelp 
has more  than  170  million  unique  site visitors  per month  who  obviously  find  it valuable”*. 

If system  perceived  credibility  is low,  the  potential  to  influence  user  behavior  will  be 

low  as  well.  This  is irrespective  of the behavioral  model  accuracy,  targeted  motivators  and 

optimal  mechanics  employed  within  the game  definition  specification. 

Perceived  credibility  provides  a  litmus  test  for  even  considering  the  deployment  of 

captology  techniques  within  the  systems  you  are  designing.  If  you  can’t  gain  trust  in 

advance  or earn  it early in the experience  flow, the ROI  for implementing  captology  methods 

will be negative. 

Pervasiveness 

Captology  has  had a significant  influence  in software  domains  ranging  from  eCommerce  to 

fitness wearables.  Many of the motivators  and mechanics  utilized  are  similar to gamification. 
However,  this  approach  does  not  add  games  on  top  of existing  UX.  In  practice,  it focuses 
primarily  on  the  presentation  of  information  (attributes)  and  the  manipulation  of  user 
flow  to  influence  behavior.  The  persuasive  message  may  be transparent,  such  as  providing 
contextually  relevant  warnings  to  cardiac  patients  to  consume  less  sodium  as  they  enter 
a restaurant.  It can  also  unfortunately  be  manipulative  when  “Only  one  left  at  this  price” 
annotations  appear  next  to  an  object  on  a  catalog  page  when,  in  fact,  the  warehouse  is 
overflowing  with  that  particular  item. 

Persuasive  content  appears  in many UI widgets  and screen  archetypes  that we  encounter 

daily. These  include: 

Popups 

- 

- 

Advertising  (discount  offers) 

Chat  boxes 

Personalized  web  content 

GAME 

247 

Annotations  in shopping  catalog pages 

- 

- 

Discounts 

Limited-time  offers 

Recommender  systems 

- 

- 

- 

Based  on  aggregate  user  behavior  (frequently  bundled  products) 

Forhigher-priced  substitutes 

Showing what  others  with  a similar  behavioral  model  purchased 

Social  and crowd-sourced: 

- 

- 

- 

Ratings 

Rankings 

Reviews 

Business  and  Deployment  Models 

As  with  gamification, 

persuasive  technology  has  multiple  business  deployment 

configurations.  The most  applicable  models,  motivators  and mechanics  for each  deployment 

vary  somewhat  with  their  software  domain. 

The three  most  common  business  deployment  configurations  are: 

i 

Core  value  proposition; 

2.  Mutual  value  exchange;  and 

3.  System  owner  profit maximization. 

Examples  of each  deployment  type are  captured  in FiGuReE  78.  The core  value  proposition 
deployment  is typical  of patient  and  health  management  apps.  The  Noom  weight-loss  app 
shown  here  is  an  example.  In  this  case,  the  user  subscribes  to  the  value  proposition  that 
the  application  can  solve  their  problem  or  concern.  The  Noom  screen  (left side)  is trying  to 
persuade  the user  of two  things:  that  they can  achieve  the desired  weight-reduction  goal in 
a reasonable  amount  of time  and  to  try the  solution  for  “free.”  It is not  clear  that  the  free 
trial  period  is two  weeks  while  the  personalized  plan  it will  recommend  has  a  duration  of 

several  months. 

248 

UX  MAGIC 

Weight  loss 

Restaurant  finder 

Home  real  estate 

Based on  your  answers 

wll  be 

165  Ibs  by October  1 

Took  quite  a  while  until  a  waitress  came  by  our  table 
to  take  our  order,  at  least  20  minutes  after  seating 
Loved  the  salmon!  Grilled  to  be  slightly  crunchy,  but 
not  burnt. 
Service  was  pretty  good  once  things  go... 

Juicy  and  cooked  just  nght 

‘eed  more 

$1,800,000  & 

43:31  Bayne  P  San  Jose,  CA  95130 

6 

5 

3 
Batt 

2,108 
tt 

0.27 

Actes 

bot 

Shana W. 

aes".  . 
ooo 

My  husband  and  | were  in  last  night  for  dinner  and 
we  haven't  been  back  since  my  sister  in-law  had  her 
wedding  reception  here  a  few  months  ago.  We  had 
a  gift  certificate  for  this  joint,  so  we  decided  to  make 
8 date  night  out  of  it... 

read  more 

Table  for  2,  Thu,  Aug  1 at 

200  pm 

Be  Ready to Buy  tow  Much  Can You  Borrow 

F)  active 

womcome 
2  bulnin 958 

LA  $853 per satt 
[fat 
EA,  Single Famity 

Style 

View  More  Details 

Core  value  proposition 

Mutual  value  exchange 

System  owner  priorities 

Figure  78:  Examples of different  captology  deployment  business  models 

The  middle  screen  is  from  the  Yelp  mobile  app.  All  review  and  social  media  systems 

that  depend  on  user-generated  content  (UGC)  are  a  mutual  value  deployment.  Yelp  needs 

the  UGC  in  order  to  exist.  In  return,  it shapes  and  shares  this  information  to  support  user 

decision  making  based  on  the  service  it provides.  Yelp  is  trying  to  persuade  the  user  of 

three  things:  that  the  reviews  are  accurate,  to  write  their  own  review  and  to  click  on  the 

reservation  button.  The  reservation  button  is  a  revenue-generating  action  in  the  Yelp 

conceptual  model  prioritization. 

The  screen  on  the  right is from  the  Realtor.com  mobile  app.  It typifies  an  owner  profit- 
maximization  deployment.  This  app  is trying  too  hard  to  persuade  the  user  to  contact  a 
sales  agent.  There  are  four UI controls  in this  little  mobile  screen  that  all do the same  thing. 
In  business  school,  this  screen’s  purpose  is  known  as  lead  generation.  Providing  your 
contact  information  will  allow  the  system  owner  to  sell your  information  (e.g.,  that you  are 
a potential  client)  to the highest bidder.  It is  a macro-revenue  event  for the system  owner  in 
their  conceptual  model  prioritization. 

Information  Manipulation  Basics 

Textual  information  manipulation  is the simplest  and least  expensive  approach  to influence 
user  behavior.  Most  often this manipulation  is visualized  as annotations  associated  with the 

GAME 

249 

object attribute  of primary interest  to the user  (typically price in shopping  or a personal  goal 
in fitness). 

There  are  two  categories  of embedded  information  manipulation: 

* 

- 

Supplementing  with  comparative  attributes 

Augmenting  with  persuasive  content 

Both  variations  can  be seen  in the mobile  shopping  screens  shown  in FIGURE  79. 

Supplemental 
(Anchoring) 

, Augmented 
(Urgency) 

Lenovo  ThinkPad  Yoga 
LIE-~G3  11.6  Touch  Ultra 

Culsinart  16  Ot.  Stockpet 
with  Lid 

JBL  On-Ear  Bluetooth  Stereo 

;  Headphone 
e 

£40 

Or--tar 

B 

Bi 

tock  Stvpe  in 3-5 

husirvess  dayet 

Figure  79:  Supplemental  and  augmented  persuasive  contentand  mechanics 

The  attribute  of primary  user  interest  is the  current  price.  These  screens  contain  the 
supplemental  information  of the  original  price,  visually  deemphasized  through  a  reduced 
font  size  with  a strike-through  typeface  structure.  The  strike-through  graphic  convention 
communicates  that  this  is  a  prior  value  in  most  cultures.  The  right-side  screen  is  also 
augmented  with  the  additional  annotation  stating  “6  days  left...”  in order  to  persuade  the 
viewer  to act now.  Neither  the supplemental  nor  the augmented  information  in these  screens 
is necessary  to complete  the purchasing  flow.  They exist  purely for persuasive  purposes.  The 
mechanics  underlying  each  presentation  manipulation  will be discussed  in detail  shortly. 

250 

UX  MAGIC 

Conceptual  Model  Implications 
Informational  content,  annotation  and  user-directed  messages  are  always  associated  with 
a specific  object  in the  conceptual  model.  These  extra  forms  of media  and  communication 
constitute  an additional  attribute  type in the conceptual model.  For example,  a product object 
in  eCommerce  has a price  attribute,  a  discount  attribute  and  could  have  a  sale  markdown 
duration  attribute.  Object attributes  in fitness  and medical  solutions  contain  attribute  values 
for current  and  historical  data.  They also  contain  attribute  values  for the health  plan  goals 
and  plan duration. 

Captology  frequently  manipulates  information  by adjusting  the  presentation  of core, 
augmented  or  supplemental  attribute  values  in real  time.  These  UX  adjustments  are  made 
based  on  a game  theory behavioral  model  and targeted  motivators. 

Motivation 

Captology  can  utilize  both  intrinsic  and extrinsic  motivators.  The  intrinsic  versus  extrinsic 

choice  is  generally  associated  with  the  software  domain  of  interest.  In  eCommerce,  the 

commonly  targeted  extrinsic  motivators  are  benefits,  reward,  fear  of  loss  and  greed.  In 

medical  and  fitness  applications,  the  frequently  targeted  intrinsic  motivators  include 

belonging,  curiosity,  mastery  and  pleasure. 

Captology  techniques  are  rarely  applied  in  the  enterprise  software  domain.  However, 

when  they are  deployed,  they frequently  target  the  negative  extrinsic  motivators  of fear  of 

loss  and  fear  of punishment.  These  motivators  require  use  of the most  aggressive  captology 

mechanics.  Examples  include  call  center  software  that  makes  employees  aware  they 

are  being  watched  in  real  time  by their  supervisor.  This  scenario  steps  over  the  line  into 
the  dark  patterns  region  in  my  opinion.  When  negative  motivators  are  used  in  enterprise 
systems,  employees  can  be expected  to disengage  (quit)  or  sabotage  this  fascist  approach  to 
behavioral  motivation.  Even  if effective  initially,  it won’t  survive  long. 

The  true  IxD  Jedi  does  not  use  dark  patterns  in  any  software  domain  or  business 

deployment  configuration. 

Mechanics 

Over  40  persuasion  mechanics  have  been  identified  in the  HCI  literature’.  Many  of them 
were  introduced  in  the  game  theory  fundamentals  section  of  this  chapter.  The  design 
patterns  used  to  instantiate  these  mechanics  can  be  different  from  their  visualization  in 
gamification,  so we  will  review  the major ones  with  specific  screen  examples. 

GAME 

251 

The subset  of mechanics  most  relevant  to persuading  task completion  are  these: 
Gentle 

* 

- 

Anchoring 

Urgency 

 Self-monitoring 

Reduction  (Simplification) 

Moderate 

Suggestion  (positive,  negative,  invitation  or  reciprocal) 

Personalization  & Tailoring  (individual  versus  group) 

Simulation 

Aggressive 

Tunneling 

Overt  surveillance  (user knows  they are  being watched) 

Anchoring  and  Urgency  Mechanic 

FIGURE  79  above  illustrated  the  use  of the  anchoring  mechanic  to  display  a  reference  list 

price  (which  may  or  may  not  be  accurate)  as  well  as  the  urgency  mechanic  pressuring  the 

user  to make  an  immediate  decision.  Additional  examples  are  provided  below  for the  other 

major  IxD-relevant  captology  mechanics. 

In  an  average  day  of  Internet  use,  you  will  be  exposed  to  multiple  instances  of each 

captology  mechanic.  To  some  degree,  we  have  become  desensitized  to the visual  noise  they 
create,  just  like  popup  advertising.  However,  you  will  notice  them  everywhere  if you  pay 
close  attention  to fine  details  of each  new  browser  page. 

Self-Monitoring  Mechanic 
The  quantified-self  technology  trend  with  fitness  wearables  and  sleep  sensors  under  our 
pillows  at night present  many  excellent  examples  of how the self-monitoring  mechanic  can 
be deployed  even  on  the  smallest  screens.  Examples  from  the Apple  watch  appear  below  in 

FIGURE  80. 

252 

UX  MAGIC 

Workout 

Outdoor  Run 

10:25 

Quick  Start 
Outdoor  Walk 
Open  Goal 

Outdoor  Run 
Last:  6.90  kilometers 
May  24,  2017 

Outdoor  Walk 

+ 

<a 

. 

KILOMETER 

Outdoor 

Run 

2:12 

O 
5'5 a" 
Current  Pace 

40:52.64 
5'36' km 
174BPpmM 
7.56km 

Figure  80:  Self-monitoring  mechanic  example  from  Apple  watch 

This  mechanic  relies  on  the premise  that  once  we  elect  to measure  our  personal  behavior, 

we  become  more  motivated  to  achieve  our  goals.  Self-monitoring  is intrinsic.  It does  not 

require  the  extrinsic  competitive  motivator  to  be  successful.  This  persuasion  mechanic  is 

also  used  in personal  finance  management  apps  to  encourage  saving  money  and  adhering 

to a budget. 

When  health  and  fitness  apps  contain  social  competition,  this  again  represents  a hybrid 

flavor  of applied  game  theory.  It mixes  concepts  from  both  captology  and  gamification  into 

the  same  solution—one  scoop  of vanilla  and  one  scoop  of chocolate. 

Reduction  Mechanic 

The  reduction  mechanic  is  illustrated  in  FIGURE  81  where  the  laborious  task  of  entering 
nutritional  information  into  a weight  management  app  has  been  simplified  via  automation 
with barcode  scanning.  This  simplification  makes  it much  more  likely that the user  will enter 
the food  they are  planning  to or have  consumed.  This  user  flow improves  both  efficiently  and 
accuracy. 

GAME 

253 

Brand  Name  Foods 

~a 

Nearby  Restaurants 

Ld 
3 
? 
¥ 
Y 

os) 
o 
Ld 
@ 

Figure  81:  Reduction  mechanic  example 

Other  examples  of the reduction  mechanic  found  in these  screens  include  the My Foods 

list  and  the  Previous  Meals  list.  Both  remove  friction  in data  entry  by taking  advantage  of 

the  fact  that  people  are  creatures  of habit  when  it comes  to  eating.  Humans  tend  to  have 

repetitive  patterns  of consumption,  rotating  through  the  same  breakfast  foods  and  recipes 

they use. 

Suggestion  Mechanic 

The  moderate  captology  mechanics  begin  with  suggestion.  Depending  on  the  context,  the 

suggestion  can  be more  or less aggressive.  Suggestions  appear  in a wide variety of interaction 

locations.  They appear  both  within  applications  and  via  “out-of-app”  experiences  through 

device  desktop notifications  and other media  channels.  Suggestions  are  most  effective  when 

they areimmediately relevant to theuser’s  current  activity or offered right before that activity 

is scheduled  to  begin.  FIGURE  82  shows  two  examples  of Internet  browsers  competing  for 
desktop  dominance.  Both  suggest  they should  be your  default  browser.  They both  introduce 
(trigger)  this  suggestion  the  instant  you  open  them  if they are  not  your  current  OS  default 
browser.  If either  dialog box were  to appear  while  you were  playing  a video  game,  it would  be 
ignored because  the suggestion  would  not be contextually  relevant. 

254 

UX  MAGIC 

(7) Firefox 6  not currently set as your default browser Would you bike to make @ your default browser? 

Contextual 
Suggestion 
(dialog  widget) 

: 
:  A  you like to make & your default browser? 

internet  Eqplorer it not currently your default browser  Would 

[V) Aways perform this check when stating Intemet Explorer 

Tunneling 
Opportunity 

Figure  82:  Suggestion  mechanic  example  with  tunneling  added  on 

The  Internet  Explorer  dialog  takes  a slightly  more  aggressive  approach  than  Firefox  by 

including  the tunneling  mechanic  while  it has your  attention.  The  addition  of the checkbox 

UI  control  tries  to  gain  a  recurring  advantage  over  other  browsers.  This  constitutes 

tunneling  because  the checkbox  is selected  by default. 

Personalization  & Tailoring  Mechanic 

Most  content  recommender  functions  for  movies,  books  or  other  merchandise  utilize  the 

personalization  mechanic.  An  example  from  Amazon  appears  in  FIGURE  83A  where  two 

different  recommendation  algorithms  are  adding  persuasive  content  to  the  same  screen. 

This  is clearly  an  owner  revenue-maximization  deployment  of persuasion  technology. 

GAME 

255 

a  fotayt  Cems  GetCecs 
i=  Searct Al  the ener of everycay tengs 

Set 

Hep 

Things 
The Design  of Everyday 
ty Gores A Normas  ~ 4 
cane 

27) Sues  wees 

BB 1  coves 

re 

| |  we  Son 

Vow Aecowe~  Prime  cat  iie- 

»  Gey Now 
oy: 7} 

Stt 25 

—“|es"  joe? 
titeenGae 

= 
> 
Mentnsllt 

©  Umed  ¢ 

e@r 

. 

- 

oe 

saw 

is 
dAusiew 
say  tee oe 

>  hee  ee 

Seacohiestecicer tole dithie cen 

- 

The Orgy of Et rerycay  Megs  Sex eed ane Eegarced  Emcor 
m2 
atene 
lermorey  ay of Here 

Fret  bub renses DSCOVETOS 
Quelly  HF Fs Key COPWENTWE  C208  Men  CaTe  Ferre  Now 
Domae A Normar  tomer  Drector of the mative tor Cogytwe  Scarce  at Se Uwe  ty 
SF Centers  Ores  Noe erat Gren eo Pe cee Competing  torte  Te Deng  of 
Sveryeay  Tregs  6  2  Domerts  Seow oF Tomar’  eh y-sotw  Seuss  bate)  Dustomes 
wes  ONeT  oy  Ture  Den 

yae 

tees 

Price  for  ati  Deee  $4.8 

Sree  eater)  ore  cory  wae 

A me i ot 

we 

Amazon  persuades  users to  purchase 
additional  items 
by presenting  them  | 
with tailored  suggestions  based on 
behavioral, 
user data. 

. 

a 

me 
Seed Gent wat our 
+ eee 

e 

Yas,  | wat FREE Taao-they 
with Amazon  Pome 
Bracing 

sw 

Sige  ©  to  te  on 6-clee 
— 

Want  t Tusedny, Ped, 
Coser wtie  13  tre 32 reine anc 

167 

Gne-Day Ott 

” 

2  — 

Buy Uses 

s0.8 

Ads to Vier Liat 

. 

Paget  of © 

a 

Dor?  Make Se Think, 
Reveset  A  Commor  = Oeser.  Sevaed  arc 

Univers’  Ponceies of Pictre  This:  How 

bpresacrcas 
my Berg 
aneas  t2 

Dor't Aiaiee Me Teer! 

ou  Car 
Osys  Te Fe "any  A  Cormor  Sense 
Way 
Mek Ketier 

Reoraec” 
Steve 

to 

Arg 

» 

Seve try 

aoe 

ener  *« 
oT 
pS irae  ey 

*eeee  & 

scr 

eaeee 

weees  2 

$9 6) em, 

203 

Customers  Who Bougnt  This ham Also Bought 

- 
an 

i 
ie 

= 

“te 

= 

a 

: 

fe 

7 

: 

Qeegres  fo Seo 
>  Merry  Oreytues 
eneee 
bec 

Tne Omar 
Crvevosy  Moe 
wesel  rs 
a  oe 

a 

nee 
—— 

theese tp Teme  = ieterecter  One 

Gor) 
&  Comror  Sevus 
Aare 
+  Seve  & 

ener  OF 

= 

$22  73 wee 

Sere  ow 
Fogo 
a4 
‘ 
eee 

— 

Ss 

—_ 
4 

, 

trotora  Oeegr 
Wry  We Love  for 
ad 
oo  Sow 

“—s 

Tl] 
4  ow 

$95 

Figure  83a:  Example  of personalization  mechanic  used  in Amazon  shopping  screen 

The  individual  personalization  mechanic  is  also  the  basis  of entire  services  such  as 

Pandora.  This  music  service  uses  AI  to  create  private  radio  channels  based  on  the  user’s 

listening  behavior.  An  example  screen  from  Pandora  is  shown  in  FIGURE  83B.  This  is  an 

example  of persuasion  as  a core  value  proposition  deployment  in the consumer  domain,  as 

opposed  to the medical/health  ones  we  have  previously  studied. 

256 

UX  MAGIC 

4:21  PM 

LikeLove  Ra 

: 

4:21  PM 

LikeLove  Radio 

: 

at 

ms 

on 

LikeLove  Radio 

7 

& 

+ 

Session  History 

Thumbed  up tracks 

Good  Vibes 

is) 

Digital  Love 

Log  Jammin 

Standing  At  The  Gates 
LikeLove 

Station  Created  From 

Thurbed  down  tread 

Good  Vibes  A 

Beatror 

LikeLove 

Add  Variety 

Station  Name  & Description 

Standing  At  The  Gates 

Figure  83b:  Pandora  based  on  the  captology  personalization  mechanic 

Credit  for  the  transparency  principle  should  be  awarded  to  Pandora  in  this  example 

because  they are  clear  what  data was  used  to invent  the recommended  station. 

The  difference  between  the  tailoring  and  personalization  mechanics  is that  tailoring 

focuses  on  groups  while  personalization  focuses  on  individuals.  Tailoring  might change the 

terminology  used  on  a website  based  on  the viewer’s  professional  role. 

Simulation  Mechanic 

Simulation  is an  approach  used  in the many  software  domains.  In the consumer  domain,  you 
see  it in automotive  websites  that  provide  car  configurators.  An  example  is shown  in FIGURE 
84  from  the BMW  USA  site. 

GAME 

257 

Conversence  and safety to keep you mowng  af year 
[omens } 

Figure  84:  BMW  car  configurator  web  pages 

In  the  four  screens  (out  of  many  possible  steps)  shown,  the  car’s  colors,  wheels  and 

interior  package  are  all  modified  by stepping  through  a screen  archetype  that  combines  a 

wizard  and  a property  sheet  control.  The  goal of this  simulation  is to persuade  the user  that 

their  every  desire  can  be met  leading to the system  owner  objective  of a new  car  order.  While 

the  user  flow  is sequential,  this  is not  a tunneling  example  because  the  user  can  exit  at any 

time  and  usage  is voluntary.  However,  on  occasion  when  you  want  one  option,  it does  tell 

you  that  you  need  to  include  something  you  really  don’t  desire.  So, in that  sense,  there  is a 

bit of local  tunneling  based  on  manufacturing  constraints  and marketing  decisions  between 

steps  in the wizard. 

Tunneling  Mechanic 
Tunneling  is  an  aggressive  and  particularly  annoying  captology  mechanic  that  takes 
advantage  of the user being locked  into a serial flow or an activity they must  finish.  It appears 
in many different  situations  and screen  archetypes.  The tunneling pattern  occurs  frequently 
during  software  installation  to  persuade  acceptance  of additional  products  or  services.  As 
shown  in  FIGURE  85  from  the  MS  Windows  10  installation,  the  default  action  is Next.  There 
is no  explicit  Skip action  in this  screen,  which  is designed  to deploy bundled  products  along 
with  the  operating  system.  This  flow  is not  entirely  Microsoft’s  fault.  Due  to  various  legal 

258 

UX  MAGIC 

rulings  in the  EU,  product  bundling  within  operating  systems  without  user  consent  is no 
longer allowed.  If it were  still permitted,  these  apps would have been  automatically  installed 
in the background  without  seeking  the user’s  consent. 

New  apps  for the  new  Windows 

These  apps don't just come with Windows  10, they were built for it. Better yet, theyll work as 
beautifully  on your phone and tablet as they will om your PC Click Next to use them to open files and 

Photos 

Microsoft  Edge 

a  Photos  and videos from  afl your devices  are 

automatically  organized  imto albums,  enhanced  to look 
thew best, and ready to share 

e  The web at its best Take  notes Girectly  on pages  find 
things  faster,  and read distraction-free 
wth Microsofts 
eres beronernerr 

Music 

Movees & TV 

®  Play and manage  your music collection  on your PC, 

-  Rert and buy the latest  mowes  4 TY shows  and watch 

phone,  and Mbox,  Want  more? Subscribe  and get 
unlimited listervng  to meflions  of tacks (where 

thern in high defirepon  (where  evalabie)  Mt plays all your 
personal!  vedeos  too 

available) 

Figure  85:  Tunneling  mechanic 

Tunneling  also  occurs  whenever  terms  and  conditions  screens  appear  for a service. 

Reading the terms  and conditions  is burdensome  (costly),  the user  has no  ability to negotiate, 

and  the  user  is  in  a  hurry  to  proceed  to  the  task  function  that  the  product  fulfills.  Asked 

at  any  other  time,  the  user  would  defer  agreement.  In  the  installation  case,  they will  most 

likely  accept  without  even  bothering  to  read  the  terms  or  considering  the  consequences. 

This  is exactly  the behavior  the system  owner  is trying  to persuade  the user  to exhibit. 

Surveillance  Mechanic 

Surveillance  technology underlies  all game  theory flavors.  Similar  to gamification,  captology 

relies  on  both  proactive  surveillance  and performance  tracking. 

When  real-time  surveillance  is  explicitly  visualized  within  the  UX,  it  becomes  a 
captology mechanic  not just game  infrastructure.  The purpose  of this mechanic  is to inform 
the  user  they  are  being  watched  and  perhaps  to  intimidate  them  into  engagement.  The 
chat  UI  widget  is the  most  frequently  used  design  pattern  to  implement  the  surveillance 

GAME 

259 

mechanic.  Several  popup  customer  support  widgets  appear  in FIGURE  86.  The  conversations 
they  are  offering  to  start  might  be with  a human  operator  or  with  an  Al  masquerading  as 
one. 

QUESTIONS? 

_ 

Chat  live  with  an  online 
representative. 

ory 
cisate 
is  @ 
0.  OW  Line  MOR  cotware  otitinet 

compete 

R 

Vat  yon tbe tan oman  Livny Hats Chat 
sith pete of cur Wtatt eratubar's 

Wf accept  | Be decline 

Cees oftorces taameation 
senctnrbe 

Figure  86:  Surveillance  mechanic  (making  it  clear  you are  watched) 

This  design  pattern  is encouraging  the  user  to  engage  in a conversation  that  will  allow 

the vendor  to  target  their  needs  more  precisely.  It can  also  keep the  user  on  the website  for 

_  a  longer  period.  This  mechanic  also  has  the  effect  of encouraging  the  user  to  only browse 

through  items  that  they  are  serious  about.  This,  in  turn,  provides  more  valuable  tracking 

data from which  to proactively  offer  a precisely  targeted  deal  or  a more  persuasive  discount. 

Persuasion  Anatomy 

Mechanic  selection  is  only  one  of many  design  decisions  that  must  be  made  to  specify  a 

captology  implementation.  Timing  and  behavioral  change  models  must  also  be defined.  In 

order  for a person  to be persuaded  to change  their behavior,  three  factors  must  align: 

Trigger 

Ability 

+ 

Motivation 

The  trigger  event  instantiates  the  persuasive  conversation,  for  example,  to  invite  the 
user  to  lose  weight  or  purchase  a new  car.  In both  the  eCommerce  and  health  domains,  a 
trigger  may  be as  simple  as  an  email  or  text  message  that  contains  a reminder  or  a product 
discount  offer.  Sometimes,  a simple  change  to the  trigger  design  (message)  or  its timing  is 
all  that  is necessary  to  start  the  desired  behavioral  engagement  when  previous  attempts 
have  failed. 

Once  the  trigger  is  received,  the  user  must  have  the  ability  to  act.  There  are  many 
dimensions  of user  ability that must  be considered.  Any one  of them  can  become  an  obstacle 
to engagement.  The most  common  include  these: 

260 

UX  MAGIC 

Time 

Money 

Strength 

Mental  energy 

Knowledge 

Social  conformity 

IxD  can  influence  the  user’s  ability  to  act.  The  cost,  complexity  and  burden  of many  of 
these  dimensions  can  be  decreased  via  the  reduction  mechanic.  This  can  be  accomplished 
via  design  pattern  selection  and  business  decisions  and  also  through  automation.  For 
example,  1-click  shopping  saves  time  and  discounts  reduce  cost. 

Converting  a personal  activity  into  a group  activity  can  make  it more  socially  acceptable 

and  remove a barrier  to engagement.  Exercise  classes  are  a good example.  When  people join 

a  gym,  they  are  more  likely  to  participate  when  they  sign  up  for  a  class.  There  is  a  social 

conformity  expectation  to be met by attending  the class  and not  letting down  the instructor 

or your  classmates.  This  is an  example  of leveraging  Bartle’s  social  gamer  persona  research 

from  a captology  perspective. 

Automation,  not  IxD,  is the  most  powerful  way  to reduce  mental  and physical  effort.  For 

example,  climate  controls  that  allow  the  user  to  set  a single  target  temperature  (attribute) 

value  require  less  cognitive  and  perceptual  effort  than  manually  controlling  temperature 

and  fan  speed  while  driving  or  in  your  home.  The  value  proposition  for  the  Nest  climate 
control  system  is  to  both  reduce  cognitive  load  and  save  energy  through  automatically 
learning  your  temperature  preferences  throughout  the  day. 

Another  powerful  example  is  how  social  media  has  increased  our  ability  to  stay 
connected  by reducing  the  time  and  mental  energy  necessary  to  keep  up with  friends  and 
family.  Social  media  is  the  poster  child  for  the  mutual  value  exchange  business  model. 
The  underside  of this  automation  is that  it is powered  by persuading  members  to  give  up 
their  privacy  and  consent  to  surveillance.  Other  examples  include  financial  Management 
apps  that  can  automatically  track  your  spending  or  health  applications  that  automatically 
connect  to  blood  pressure  monitors,  blood  glucose  meters  and  fitness  wearables.  They  all 
reduce  the amount  of mental  and physical  energy  we  are  required  to invest  in order  to act  on 
the technology-initiated  behavioral  change  suggestion. 

Motivation  is the  most  complex  component  of persuasion.  Applied  game  theory  comes 

GAME 

261 

back  into  the  story  now.  The  majority  of the  intrinsic  and  extrinsic  behavioral  motivators 
are  applicable  to persuasive  design. 

Motivation  and  ability are  covariant  in persuasion  as  illustrated  in FIGURE  87. 

High  Motivation 

* Trigger 

4 

Low  Motivation 

Low  Ability 

High Ability 

Figure  87:  Motivation  versus  ability  to  change 

When  the  motivation  level  and  the  ability  required  to  engage  are  both  high,  the 

likelihood  that  the  user  will  respond  to  the  trigger  increases.  When  motivation  is low,  the 

economic  and mental  effort  required  to respond to the captology  trigger must  be minimized 

and perhaps  reduced  to just a single  click on  a “free”  target  offer  to start  the  engagement. 

Scenarios  Selection 

Human-to-human  and  technology-to-human  attempts  at persuasion  can  backfire.  In spite 
of technology’s  persuasive  advantages,  the  risk  of failure  is still  high  unless  the  approach 
is targeted  and  tested  in a very  narrowly  defined  scenario.  Computers  cannot  yet  adjust  to 
facial  expression,  tone  of voice  or subtle  conversational  clues  to quickly adjust the persuasive 
interaction  if there  is  a scenario  or  user  goal  mismatch.  Perhaps  another  50  years  of AI 
research  will  enable  computers  to  detect  the  user’s  emotional  state  accurately  and  adjust 
accordingly.  Until  then,  as  Fogg  notes,  best  practice  requires  pre-coding  the  persuasive 
interactions  on  a per-scenario  basis*. 

Persuasion  scenarios  vary  in two  dimensions: 

- 

- 

Timeframe 

Type  of behavioral  result 

262 

UX  MAGIC 

The  timeframe  describes  the  recurrence  frequency  of  desired  change,  such  as  doing 
something  for  the  first  time,  doing  it weekly  or  transforming  it  into  a  perpetual  habit. 
The  desired  result  type  has  more  parameters,  such  as  performing a totally  new  behavior 
(perhaps  the  most  difficult  case)  versus  re-performing  a  learned  behavior,  versus  doing 
more  or  less  of a  specific  behavior.  It  also  includes  the  total  cessation  of an  activity—for 
example,  to stop  smoking. 

Fogg  cataloged  the  combinations  of timeframe  and  behavior  type  into  a  helpful  tool 
called  the  persuasion  grid?*,  which  initially  contained  15  scenarios.  An  expanded  version 
of  this  grid  based  on  one  published  by Anderson®  is  shown  in  TABLE  33.  This  version 
covers  35  unique  scenarios.  Anderson  extended  the  grid  to  include  the  “at  will”  and  “on 
cue”  timeframes  as  well  as  to  differentiate  activities  that  commit  the  user  to  an  ongoing 
obligation.  For  example,  the  adoption  flow  in MatchDog  results  in an  ongoing  obligation  of 
pet ownership.  It is more  serious  than  just buying  a book  about  dogs. 

Timing 

Perform  anew 
behavior 

Perform 
existing 
behavior 

Increase 
behavior 

Decrease 
behavior 

Stop  behavior 

Don’t  eat  dessert 
tonight. 

Take  a new  type 
of survey  online. 

Purchase  book 
at Amazon. 

Buy additional 
books  today. 

Spend  less time 
on  Facebook. 

Don’t  eat  dessert 
tonight. 

Refuse  to continue 
chemotherapy. 

Adopt  a dog! 

Agree  to  host 
a party. 

Agree  to  pay  more 
on  a  mortgage. 

Don’t  complain 
about  anything 
today. 

Play  anew 
video  game 
for one  hour. 

Exercise  for 
30  minutes. 

Floss  teeth  longer 
for  2 weeks. 

Pay lesson 
a credit  card 
onetime. 

Spend  less 
money  on 
Starbucks 
this  month. 

Refuse  to continue 
chemotherapy. 

Don’t  complain 
about  anything 
today. 

Don’t  smoke 
after  dinner 
every  evening. 

Attend  online 
class  each  week 
fora  month. 

Gamble  online 
each  morning 
at 10am. 

Exercise  with 
higher  heart  rate 
each  morning. 

Eat  smaller 
portions  for 
dinner. 

Don’t  smoke 
after  dinner 
every  evening. 

Don’t  buy any 
extras  at the 
checkout  stand. 

Report  any 
spam  to AOL. 

Drink  water  at 
each  fountain 
you  see. 

Write  a longer 
thank-you  note 
after  party. 

Control  your 
road  rage  during 
rush  hour. 

Don’t  buy any 
extras  at the 
checkout  stand. 

Stop  interrupting 
during 
conversations. 

Read  website 
privacy  policy. 

Check  for 
computer  viruses. 

Check  for 
computer  viruses 
more  often. 

Drink  less  coffee. 

Stop interrupting 
during 
conversations. 

Stop  cursing. 

Use  Bing as  your 
search  engine. 

Maintain  good 
posture. 

Think  thoughts 
of appreciation. 

Reduce  energy 
consumption 
at  home. 

Stop cursing. 

Table  33:  Behavior  change  and  timeframe  matrix  (after  Anderson) 

GAME 

263 

A captology  IxD  specification  for each  scenario  grid cell  will  have  its  own  combination 

of: 

* 

Motivation  targets 

Interaction  trigger 

Required  abilities  (constraints) 

- 

Suitable  mechanics 

Most  importantly,  behavioral  transformation  often  takes  place  in  gradual  stages. 
Success  is more  likely to be achieved  via an  incremental  approach  that moves  from an  initial 
starting  cell to the final  destination  cell in the grid,  one  box at a time. 

Something  you  have  never  done  before  will  not  become  a habit  immediately.  It requires 

continuous  reinforcement  and  constant  repetition  to  become  an  ingrained  behavior. 

Therefore,  a  “new”  behavior  will  most  likely  start  in  the  top  row  of the  grid.  The  final 

desired  result  will  require  a sequence  of captology-guided  interactions  that  moves  the  user 

down  several  rows  to the final  target  cell.  The  user  is assumed  to be in only one  cell at atime 

for any specific  behavior  change  the  IxD  is attempting  to drive. 

Progression  within  the  grid will  not  necessarily  proceed  linearly.  Regression  can  occur. 

When  regression  does  occur,  a trigger  or  mechanic  different  from  the  original  one  within 

the same  cell may be needed  to activate  re-engagement. 

It is beyond the  scope  of this book to itemize  the trigger-ability-  motivation  combinations 

pertinent  to  each  scenario  cell.  Even  within  a given  cell,  the  optimal  combination  will  also 
vary with  task type  and  software  domain.  In addition,  the body of research  and  case  studies 
to  draw  upon  is constantly  evolving.  Any book  that  documents  the  factorial  combinatorics 
for each  box will  rapidly become  obsolete. 

Fortunately,  you  know  how to use  the  Internet. 

Start  by  researching  the  latest  patterns  that  have  been  applied  in  comparable  case 
studies.  If you  have  the  resources,  it is  even  better  to  conduct  your  own  experiments  to 
validate  what  is  likely  to  work  best  for  your  scenario,  task  and  domain  situation.  In  the 
consumer  Internet,  this  kind  of  research  is  conducive  to  A/B  testing  on  a  small  sample 
population.  From  the  A/B  comparison,  you  can  see  if  a change  in  trigger  or  ability  cost 
improves  engagement  and  yields  better  results  than  the  current  baseline  design.  More 
formal  and  controlled  research  will  be  required  for patient  medical  products  and  services 
due to the risk of negative  outcomes.  You  could  make  things worse. 

264 

UX  MAGIC 

Process  Check 
Captology  requires  most  of the  infrastructure  used  in the  other  IxD  game  flavors.  Common 
to  all  flavors  are  tracking,  behavioral  modeling  and  motivation  targeting.  However,  in 
captology the algorithms  used for each will be domain-specific  and potentially be persuasion 
grid cell-specific. 

FIGURE  88  Summarizes  the differences  between  captology  and the full  IxD-applied  game 

specification  process. 

v  1. User  Tracking 

2. Behavioral  Modeling 
Y  3. Motivational  Targeting 

xX  4. Game  Definitions 

w  Mechanics  (different  than  games) 

X  Economy  (market  or task  determines) 

X  Rules  (built  into the domain  not  a game) 

?  Time  boudaries 

?  Engagement  loop 

~  Cheating  disincentives 

Figure  88:  Infrastructure  and  game  definition  elements  used  in captology 

Game  economy  and  rules  are  typically  not  invented  by the  design  team  in  a  captology 

implementation;  the  task  domain  predetermines  them.  For  example,  in  eCommerce  the 

currency  is  real  money  and  the  time  boundary  of  a  sale  is  determined  by the  marketing 

department.  If you  include  virtual  benefits,  then  the line  is crossed  back  into  a hybrid flavor 

blended  with  gamification  and  some  invention  will be necessary. 

Practical  Guidance 

From  a budget  perspective,  best  practice  is to  focus  on  improving  the  trigger  design  first. 
Then,  if that proves  insufficient,  focus  on improving the user’s  ability to act or reducing their 
cost  to do so.  The  last  resort  should  be to attempt  motivation  modification.  This  is complex 
and  expensive  because  it requires  a  full  research,  design  and  validation  cycle  similar  in 
expense  to a gamification  or  gameful  IxD  implementation. 

Ethical  Guidance 

Similar  to  other  IxD  game  theory  flavors,  the  more  invasive  the  surveillance,  the  more 
accurate  the underlying  behavioral  models  and suggestions  can  become.  This, in turn,  leads 

b) 

GAME 

265 

Does  ability  matter  in gamification  and  gameful  design? 

In general,  ability  is not  a design  consideration  in gamification  or  gameful  design.  Since  a 
secondary  or  proxy  game  is introduced  that does  not  have  an  explicit cost,  if the  user  can’t 
successfully  play the  game,  then  that  would  be  considered  a  usability  issue.  There  is no 
affordability  boundary  to be crossed  in these  other two  game  theory flavors. 

to more  precise  targeting  of manipulations  via information  presentation  and  user  flow.  The 
manipulation  as  previously  noted  reflects  the  system  owner’s  bias  and  implements  their 
priorities. 

Also,  assuming you want  to stay on  the white-patterns  side  of the ethics  line, you should 

respect  the following  design  guidelines: 

1. 

Provide  transparency  in recommender  algorithms,  data  source  and the content  they 

offer. 

2.  Add user  value  with  each  mechanic  you  deploy. 

3.  Donot  degrade  the  usability  (efficiency  and  effectiveness)  of the core  experience. 

Don’t  Game  the  IxD  Game 

The  UX  Magic  framework  places  game  theory  at  the  pinnacle  of the  triangle  for  several 

reasons: 

It is optional  (designs  can  live without  it). 

It must  be  integrated  into  a  solid  core  design  for  grammar,  visualization  and  user 

flow. 

It can  diminish  users’  trust  in the  entire  experience. 

However,  placement  at the  top  does  not  imply  that  game  theory  application  is the  last 
step  of the  design  process.  The  first  iteration  through  the  lower  three  framework  layers 
can  proceed  sequentially.  If game  theory  is  to  be  considered,  the  behavioral  model  and 
motivation  research  should  occur  in  the  discovery  and  synthesis  stages.  Game  definition 
belongs  in the  ideation  stage. 

Moreover,  the  desired  game  outcomes  should  be  reflected  early  in  the  grammar 
prioritization  to  assess  both  feasibility  and  suitable  design  patterns.  Only  a  subset  of the 
object-action pairs in the prioritization  matrix’s  upper-left  quadrant  are  rational  candidates 

266 

UX  MAGIC 

for motivational  targeting  and  behavioral  change  via  game  theory.  Choosing  the  ones  with 
the greatest  mutual  value  to the  user  and the business  model  is recommended. 

Also  note  that  from  a process  perspective  if you  are  using  more  than  one  game  theory 
flavor, your infrastructure  and  design process  will need  to reflect  the union  of the checklists 
shown  in FIGURES  71, 74  and  ag.  In addition  to all four  types  of game  infrastructure,  you will 
need  all six dimensions  of game  definition. 

The  Last  Word... 

If IxD  itself were  a game,  it would  have  two  universal  laws  of play: 

1. 

Bad  game  design will  destroy  an  otherwise  competent  UX. 

2.  Poor  usability  cannot  be salvaged  through  applied  game  theory. 

In both  theory  and  practice,  these  laws  are  immutable,  just like  gravity.  You  can’t  game 

the  IxD  game.  Prepare  to do it right,  or  don’t  go there  at all. 

GAME 

267 

Game Assignment 

The  assignment  for practicing  game  theory  application  is pretty  straightforward.  Go  back 
through  your  MatchDog  design  and  apply  game  theory  to  the  Donate  and  Share  actions 
which  have  been  analyzed  for you  already  in the book. 

You can  choose  which  flavor of game  theory to apply to each  system  owner  goal. It does not 
need  to be the same  one  for each  goal. 

Your  assignment  is: 

* 

* 

« 

Specify the game  design  for Donation. 

Specify the game  design  for Sharing  user  stories. 

Convert  your  game  specifications  into  modified  screens  and  flows  for your  MatchDog 
prototype. 

Complete  instructions  are  on  the  IDF  MatchDog  project website**. 

You  will  have  to  make  some  general  assumptions  about  behavioral  models,  but  you  can 
refer  back  to  the  personas  provided  for  clues  on  how  many  separate  behavioral  models 
might be required.  If you  have a lot of time  and  the  user  research  skill,  please  proceed  and 
develop  actual  behavioral  models  and  share  them  with  the  IDF community. 

268 

References 

UX  MAGIC 

1 

Wikipedia  (2019)  Boy  Scouts  of America  history.  https:  en.wikipedia.org/wiki/Bo 
Scouts_of  America 

2  FastCompany  (2018)  T-mobile  inserted  fake  ring  tones  in  “hundreds  of millions”  of non- 
16/t-mobile-inserted-fake-ring- 

connecting  calls.  https://www.fastcompany.com/40 
tones-in-hundreds-of-millions-of-non-connecting-calls 

3  CNN  (2019)  Facebook  will  pay  an  unprecedented  $5 billion  penalty  over  privacy  breaches. 

https://edition.cnn.com/2019/07/24/tech/facebook-ftc-settlement/index.html 

4,  Fog, B,J. (2002).  Persuasive  Technology:  Using Computers  to Change  What  We Think  and Do. 

5  Schell,  J. (2014)  The Art of Game  Design: A Book  of Lenses,  2nd  Ed. 

6  Seller,  M.  (2017) Advanced  Game  Design: A Systems Approach. 

7  Macklin,  C. & Sharp,  J. (2016)  Games,  Design  and Play: A detailed  approach  to iterative  game 

design. 

8  Adam,  E. (2013)  Fundamentals  of Game  Design  3rd Ed. 

9  Zichermann,  G.  (2011)  Gamification  by Design:  Implementing  Game  Mechanics  in Web  and 

Mobile Apps. 

10  Zichermann,  G.&  Linder,  J. (2013)  The  Gamification  Revolution:  How  Leaders  leverage  Game 

Mechanics  to Crush  the Competition. 

11  Kumar,  J.  & Heger,  M.  (2013)  Gamification  At Work. 

12  Deterding,  S. & Walz,  S. (2014)  The  Gameful  World. 

13  Fog, B.J. (2002)  Persuasive  Technology:  Using  Computers  to Change  What  We  Think  and Do. 

14  Connolly,  I. & Palmer,  M.  (2016) An Introduction  to Cyberpsychology. 

15  Wendel,  S.  (2013)  Designing  for Behavioral  Change.  Applying  Psychology  and  Behavioral 

Economics. 

16  TechnologyAdvice.com 

(2019) 

Compare 

120+ 

Gamification 

Platforms. 

https:// 

technologyadvice.com/gamification/ 

17  Kumar, aa: & see M. oe Bartle’s  Biever Types for Gamification.  IDF  website. nites // 

18  McGonigal,  J. (2015)  SuperBetter:  The Power  of Living Gamefully. 

19  SuperBetter  product  website  (2019) www.superbetter.com 

20  Deterding,  S.,  et  al.  (2011)  Gamification.  Using  game-design  elements  in  non-gaming 

GAME 

269 

contexts.  CHI  2011  Extended  abstracts  on  Human  Factors  in Computing  Systems 
Kumar,  J., et al. (2013)  Gamification  at Work  CHI  2013  conference  panel  session. 

Deterding,  S. & Walz,  S. (2014)  The  Gameful  World. 

21 

22 

23 

Ibid. 

24 

Kumar,  J. (2014)  Example from guest  lecture  at San Jose State  University. 

25 

Wikipedia 

(2019) 

Self  Determination 

Theory, 

https://en.wikipedia.org/wiki/Self- 

determination_theory 

26 

Fogg,  BJ. (2002)  Persuasive  Technology:  Using  Computers  to Change  What We Think  and Do. 

27 

Grudin,  J.  (2017)  From  Tool  to  Partner,  The  Evolution  of Human  Computer  Interaction. 
Morgan  & Claypool  Publishers. 

y28 

Review  Tracker  Yelp  Data  sheet  (Q3-2018).  https://www.reviewtrackers.com/yelp- 

factsheet/. 

29 

Oinas-Kukkonen,  H.  & Harjumaa,  M.  (2009)  Persuasive  Systems  Design:  Key Issues,  Process 

Model,  and System  Features.  Communications  of the Association  for Information  Systems 

Vol.  24, Article  28. 

30 

Wikipedia  (2019)  Quantified  self. https://en.wikipedia.org/wiki/Quantified_self 

31 

Fogg,  BJ.  &  Herha,  J. (2010)  Behavior  Wizard:  Method  for Matching  Target  Behaviors  with 

Solutions.  Persuasive  Technology  Lab,  Stanford  Univ.  Lab  publication.  Available  on  lab 

website. 

32 

Fogg,  BJ.  et  al.  (2010)  Behavior  grid:  35  ways  behavior  can  change,  Persuasive-09 

conference. 

33 

Anderson  RJ.  (2012)  Captology,  The  ‘science’  of Persuasive  Technology.  Horizon  Digital 
Research  Report,  University  of Nottingham. 

34 

Rosenberg,  D.  (2019)  MatchDog  Build  Your  Portfolio  Project:  Game  Theory,  Interaction 
Design  Foundation:  https://www.interaction-design.org/literature/article/matchdog- 
build-your-portfolio-project-game-theory 

CHAPTER  8 

Elegance 

Elegance  is  a  design  term  used  to  describe  beautiful  products  as  well  as  outstanding 
architecture.  It describes  the point at which  form and function  achieve  a harmonious balance. 
Art is never  elegant!  Art  is entirely  about  the creator’s  self-expression.  Art  is experienced  by 
the viewer  at an  emotional  level  based  on  their  own  personality  and  culture.  Fine  art  has no 

functional  requirements  to fulfill.  UI graphic  design  has many! 

UX  Magic  is for  designers.  I can’t  imagine  someone  fancying  themselves  as  an  artist 

reading this  book  at all.  However,  UI graphic  design  is where  many  early-career  interaction 

designers  lack  skill  or  lose  discipline.  When  they do so  lack,  it can  inflict  collateral  damage 

on  their  portfolio,  their  career,  their work  output  and  their  employer’s  business. 

Motorcycle  Safety 

Why  do  I qualify  the  sentence  above  with  “early-career?”  It’s  because  UI  graphic  design 

safety  is like  riding  a motorcycle.  From  an  anthropological  perspective,  there  are  only two 

kinds  of motorcycle  riders: 

Bold  riders  & 

Old  riders 

The  number  of old  and  bold  riders  on  the  road  today  is Statistically  insignificant.  The 

bold  ones  typically become  roadkill  early on. 

The  proverbial  IxD  motorcycle  crash  happens  when  a  well-conceived  conceptual 
model  with  appropriate  design  patterns  and  efficient  flow  suffers  significant  degradation 
due  to  poor-quality  graphic  design.  Conversely,  excellent  graphic  design  illuminates  the 
information  hierarchy  and  clearly  expresses  the  IxD  semantics.  Done  competently,  graphic 
design facilitates  the achievement  of elegance,  balance  and  usability. 

Infinite  Possibilities  and  Ratholes 
Graphic  design is a professional  discipline  in its own  right, separate  from interaction  design. 

ELEGANCE 

20a 

The  possible  permutations  of  layout  geometry,  text  alignment  and  color  and  font 
selection  are  infinite.  The  combinations  are  as  many  as  the  stars  in the galaxy  the  IxD  Jedi 
must  traverse  to  bring  a product  to  market.  A little  knowledge  can  be  a  dangerous  thing. 
This  chapter  offers  a map  of the  galaxy  so  you  can  be an  effective  crew  member.  It does  not 
provision  the reader  with a license  to pilot the graphic  starship. 

Fortunately,  most  agency  and  corporate  interaction  designers  will  operate  within 
a  visual  system  standard  created  by  experts  in  the  field.  Interaction  designers  should 
have  access  to  UI  style  templates,  and  application  developers  should  be  provided  with 
corresponding  code  libraries.  Having  the  corporate  visual  system  embodied  in code  is the 
key factor  in enabling  both  consistent  and  efficient  implementation  for the  entire  product 
development  organization. 

Economic  Consequences 

HCI  research  has  shown  that  people  will  favor  more  elegant  visual  designs  over  sloppy 

ones.  The  data  indicate  that  users  in  controlled  experiments  will  subjectively  report  that 

interfaces  they  find  attractive  are  also  more  usable,  even  when  there  is no  performance 

difference  measured??3.  Moreover,  professional  users’  trust  in the  application  functionality 

itself  will  decline  with  poor-quality  graphic  design.  As you  learned  in the  prior  chapter  on 

captology  theory,  surface  credibility  influences  doctors’  trust  in  the  clinical  accuracy  of 

medical  systems.  The  same  is true  in software  for every  other  professional  discipline. 

In  IxD,  behavior,  presentation  and  trust  are  interconnected.  A  digital  artifact’s  first 

impression  is communicated  through  its home  screen  appearance.  In UX,  as  well  as  in life, 

you  do not  get a second  chance  to make a first  impression. 

Consider  the  following  two  examples  in  FIGURE  89.  From  your  first  impression,  which 

instills  confidence  in the quality  of service  that will be provided? 

Diz. 

UX  MAGIC 

Find  homes  in United  States 
on  Airbnb 

What  q<uests ere xaring  sbovt  homes in United  Hates 

Card Renewal 
Driver  License  /  identification 

rene 
chante Bet, 
eee i  nome neces romouert 3d OK} oe 8  paREN  ai Oo  ORD pwr homme ©  © cars to botet & domme  Sap or 
eee epee tebe Martane berpreng Cente |  TOKE  Tow SMA ama  tring MEAL) Bae Smee wnt cm ow em, TF 

6  et Rice eb Ne Rie tas pathy hr 8 FRE Prone net erat came 

The Hobbit pit  House, aka, The Pub? &  1 

aos 

mete  La  ree 

. 

as 

Figure  89:  CA  Motor  Vehicle  Department  versus  Airbnb  pages 

The  screens  on  the  left  don’t  rise  to  the  standard  of modern  web  design.  The  ones  on 

the  right  look  polished,  and—dare  we  say—elegant.  Which  would  you  rather  have  in your 

portfolio?  The  main  reason  government  agencies  survive  with  below-average  UX  design  in 
general  is that  they have  a captive  audience.  There  is no  competition  for  the  services  they 
provide. 

Scope 

Most  interaction  designers  will  be  collaborating  with  professional  graphic  designers. 
They will  utilize  templates  that  assist  in following  corporate  style guides  and  best  practice 
layout.  However,  it  remains  incumbent  on  IxD  specialists  to  understand  graphic  design 
fundamentals  and how to apply them  correctly.  No  style guide covers  100%  of the terrain. 

ELEGANCE 

273 

Gestalt  knowledge  presumed... 

Gestalt  psychology deals with  how humans  perceive Spatial arrangement  as the sum  of their 
individual  parts.  Humans  try to form  larger patterns  out of what they see  in their minds.  We 
perceive  closely grouped  shapes and  lines asa  single unit and distant ones  as unique items. 
This topic is covered  in great detail  in the HCI  literature  and textbooks.  | have  elected  not to 
include  a gestalt  section  in UX  Magic.  If you  are  unfamiliar  with  this  body of knowledge  or 
wish to refresh  it, an excellent  place to start is at the IDF website.  It contains  an  encyclopedia 
chapter on  Gestalt  Principles?  as well  as video  content. 

Gestalt  psychology  is one  of the foundations  of HCI.  It is not optional. 

The working  elements  used  to compose  a UI graphic  design  system  are: 

- 

- 

- 

+ 

Layout  (grid geometry  and  control  spacing) 

Color 

Fonts 

Motion  (beyond  the scope  of this book) 

Basic  principles  for  the  proper  selection  and  integration  of layout,  color  and  fonts  are 

reviewed  in  the  following  sections.  In  print  graphic  design,  there  is  an  opportunity  for 

artistic  expression.  Within  UI  graphic  design,  there  are  many  constraints.  Layout,  color 

and  font  decisions  must  always  support  the  interaction  design  and  clearly  articulate 

the  information  hierarchy  in  every  screen.  They  must  also  fulfill  legal  requirements  for 

universal  access. 

Starting  the  design  process  focused  on  graphic  design  instead  of interaction  design  is a 
common  and  costly amateur  mistake.  However,  to deliver  a professional  quality  experience, 
the  execution  stage  must  finish  strong  in  this  area.  One  of  the  economic  advantages  of 
conceptual  model-based  IxD  is that,  by the  time  high-fidelity  mockup  generation  becomes 
appropriate,  the  foundation  will  be  so  stable  that  the  graphic  design  work  will  require  far 

fewer  iterations. 

Layout 
Mapping  the  conceptual  model  grammar  into  a  semantic  grid  specification  was  covered 
at the  beginning  of the  Visualization  chapter.  The  semantic  grid defines  the  meaning  and 
purpose  of screen  regions.  The  five  steps  for  semantic  grid  design  are  repeated  below  for 
your  convenience. 

274 

UX  MAGIC 

Define  the purpose  of each  screen  region. 
Display  information  containment  hierarchy  from  screen  top to bottom. 

Allocate  functionality  according  to the CM grammar. 

Define  the loci  of control  for all actions: 

- 

- 

Global  at the top (or perhaps  fixed  at the bottom  on  mobile). 

Local  actions  adjacent  to their  objects. 

- 

Consistently  utilize  your  grid  + grammar  templates  across  pages. 

Asmall  set  of templates  should  cover  90%  of all pages. 

Layout  Theory 

To  reach  the  UI  elegance  bar,  we  must  supplement  the  semantic  grid principles  with  five 

additional  layout  principles.  These  graphic  principles  take  us  down  to  the  pixel  level  of 

detailed  UI  specification.  Graphic  layout  principles  focus  on  the  precise  page  geometry, 

spacing  and  the  alignment  of both  screen  regions  and  the  elements  placed  within  them. 

Color  and  font  selection  are  separate  subjects,  which  will  be explained  later.  I acknowledge 

in advance  that  there  is an  interplay  with  color  and  font  in every  screen  used  to  illustrate  a 

principle.  This  is unavoidable  and  perhaps  beneficial  as  we  need  to  understand  how  the big 

picture  integrates  at all times. 

Elegant  graphic  design  layout  requires  mastery  of five layout principles: 

- 

White  space  (aka negative  space) 

- 

- 

Use  distance  between  objects  to define  groupings. 

Leverage  gestalt  psychology  to join or  separate  items  into  distinct  visual  units. 

* 

* 

Proximity 

- 

Create  logical  relationships  key to grammar  expression. 

Contrast 

- 

- 

Avoid  similarity  as  it's confusing. 

Use  contrast  selectively  to highlight  important  objects  or  actions. 

- 

Repetition 

- 

- 

Provide  structure  and predictability. 

Leverage  human  perception  to unify items  into  a single visual  unit. 

ELEGANCE 

275 

* 

Alignment 

- 

Create  elegance,  consistency  and legibility. 

These  five layout  dimensions  work  together  to communicate  which  items  on-screen  are 
logically  grouped  versus  distinctly  separate.  Gestalt  psychology  explains  how the geometry 
in  this  visual  communication  is  interpreted  by humans  and  how  we  can  leverage  it for 
improved  clarity. 

Layout  in Practice 

When  the layout principles  are  effectively executed  in conjunction  with proper  color and font 
selection,  the  result  reaches  the  high  bar  seen  in today’s  professionally  produced  services 
on  the  web  and  in  mobile  apps.  To  demonstrate  the  concurrent  usage  of these  principles 

within  a single  system,  I will  periodically  refer  to Amazon’s  standard  eCommerce  landing 

page  (captured  in March  2019)  as  a case  study through  the  following  subsections.  Utilizing 

a single  screen  or two  makes  it much  easier  to understand  the  entire  visual  system  and how 

the  graphic  design  elements  interact.  For full disclosure,  I have  no  business  affiliation  with 

Amazon  other  than being a shopper.  I don’t  even  have  a Prime  account. 

Let’s  begin... 

White  Space 

One  of the  most  challenging  skills  in delivering  a high-quality  visual  system  is learning  to 

use  white  space.  The  first  step  is to  refrain  from  drawing  rectangular  region  boundaries  all 

over the screen.  Knowing how much white  space  is too much  and when  it’s not enough should 
be left  in the  hands  of professional  graphic  designers.  The  challenge  is further  complicated 
because  most  screen  designs  are  responsive,  so  the  spacing  between  regions  will  change  if 
the display window  is resized  or  reoriented. 

The  person  who  coined  the  term  “white  space”  clearly  had  a sardonic  sense  of humor. 
White  space  only  refers  to  the  distance  or  breathing  room  between  screen  regions  and 
clusters  of components.  The  background  of screen  regions  can  be  colored,  and  this  color 
choice  will influence  the perception  of screen  region  spacing. 

Before  we  dive  into  the  Amazon  case  study,  let’s  look  at  two  isolated  examples  of 
strong  and  weak  white  space  allocation  to  make  sure  the  practical  definition  is clear.  The 
first  example,  FIGURE  90A,  is from  the  TIBCO  product  trial  download  site.  This  site  allows 
technical  users  to try products  before  purchasing  them.  This  makes  usability  of the site,  in 

276 

UX  MAGIC 

addition  to the products  themselves,  pivotal for commercial  success. 

PTIBCO 

Welcome  Guest  son  |  MesayeR  | MrAccOUNT 

BROWSE 

ALL  PRODUCTS  A-Z 

QQ 

TIBCO  invites  you  to 
try any  of the  products 
available  on  this 
website  for a 30-day 
trial  expenence. 

: 

: 

BusinessConnect® 

Popular  this  Month 
ActiveMatrx® Service Bus 
scenic 
ActiveMatrix® Service Grid 
BusinessWorks®  Process  Monitor 
LogLogic® 
Seourlty Event Management 

Rendezvous® 

Featured  Products 

ActiveSpaces®  Transactions 
This  is a  seriously  cool  product  and  we  will  use  this 
space  to tell  you a little  bit  about  it.  Not  a lot of info 
because  this  is  not  a marketing  site  more  ... 

Spotfire® 
This  is  a seriously  cool  product  and  we  will  use  this 
space  to  tell  you a little  bit  about  it.  Not  a lot of info 
because  this  is not  a marketing  site  more  ... 

TIBCO  Foresight® 
This  is  a  seriously  cool  product  and  we  will  use  this  space 
to teli  you a little  bit  about  it.  Not  a lot  of info  because 
this  is  not  a  marketing  site  more  . 

tn ee en a a a a 

Figure  90a:  Good  white  space  example  (mockup,  not  final  page) 

In the TIBCO  screen,  white  space,  font  size  and  subtle  background  color  variation  allow 

the  three  different  content  regions  to  clearly  differentiate  themselves.  The  left  region 

contains  an  object  category  menu  that  leads  to  detailed  browsing  pages.  The  right  side 

contains  two  different  object lists, one  organized by popularity  and the other by the monthly 

marketing  priority.  This  clean  layout  inspires  confidence  that  the  download  process  will be 

easy  despite  the size  and  technical  complexity  of the products  themselves. 

FIGURE  90B  below  contains  an  early version  of the Travelocity  iPad  application. 

ELEGANCE 

a77 

Figure  90b:  Bad  White  Space  example 

The  lack  of white  space  (colored  dark  blue)  in  combination  with  the  undifferentiated 

background  color  of UI controls  causes  three  obvious  usability  issues: 

The  product  logo  appears  to  be  one  of the  left  side  navigation  tabs.  It is spaced  too 

close  to  the  FLIGHTS  icon.  (The  use  of all  caps  in  this  screen  also  causes  legibility 

issues  which  we’ll  get to  later  in the  font  section.) 

There’s  insufficient  visual  space  between  the  restatement  of the  search  parameters 

at  the  top  and  the  actual  search  results  below.  Legibility  is also  made  worse  by the 

specific  choice  of background  color  and  the  fact  that  this  background  color  is not 

distinctly  different  from  the  regions  above  and  below.  (More  on  this  topic will  follow 

under  the  contrast  layout  principle.) 

The position  of the toolbar  at the bottom  is not  visually  distinct  as  a unit,  and it is too 

far  away  from  the  table  of objects  that  it acts  upon.  This  is particularly  problematic 
when  the  table  of available  flights  is not  full  of content  and  thus  introduces  white 
space  when a logical  separation  is not  desired.  Also,  based  on  the  semantic  principle 
of  hierarchy  of  containment,  these  filter  and  sort  controls  should  be  positioned 

above  the  search  results,  not  below  them. 

Now  let’s  look  at  an  example  that  works  pretty  well  as  we  begin  deconstructing  an 

278 

UX  MAGIC 

Amazon  home  page  layout.  I’m  sure  they  will  have  updated  their  design  by the  time  this 
book  comes  out,  but  this  screen  was  carefully  chosen  because  it contains  examples  of all 
five  layout  principles. 

At  first  glance,  the  page  shown  in  FIGURE  90C  looks  clean  and  compelling.  The  white 
space  decisions  in this  screen  make  all the  regions  and  control  groupings  distinct  in both 
meaning  and  screen  position. 

=  amazon 

cl ssactarled 

San Jose  95130 

Your  Amazon.com 

Today's  Deals 

iftCards 

Whole 

Food 

egisiry 

PRIME  ORIGINALS 

: \ 

Nominated  for 
en 

Globes  rE 

' 

ion 

New  Year  New  You 

N 
@ 

_ 
Account  &  Lists 

Orders 

Try Prime 

Y +  Cart 

ee 

Bargain  finds 

Buy 2 for  $50 

The  Marvelous  Mrs  Maisel 

ack 

eapleee 
Tech  accessories 

Save  on  the  all-new  Echo  Dot.  Discount  reflected  in  cart 

" 

Refresh  your  workout  essentials  for  2019 

Excludes  tax 

See  more 

Limited-time  offer 

Shop  now 

Figure  90c:  Amazon  landing  page,  Jan.  2019 

The annotations  provided  in the subsequent  figures  illustrate  how this  one  page  exhibits 

the graphic  layout  principles. 

Proximity  and  White  Space 

FIGURE  91  shows  examples  of both  proximity  and  white  space  in the  page  header.  The  filter 
control  placed  in  the  left  of the  search  box  area  and  the  action  button  placed  on  the  right 
appear  as a Single unit  visually. 

ELEGANCE 

219 

=  Del 
G  Oeiver  & 

San  Jose  95130 

=  amazon 

©  Detver 
to 
’  San  Jose  95130 

Controls  built  into  search  box 

New  Year  New  You 

Account  & Lists 

Orders 

Try  Prime  a 

New  Year  New  You 

Account  & Lists 

Orders 

Try  Prime  ~ 

7s  Cart 

AD, 

Tab  controls 

Whitespace 

Language  & profile 
positioned  together 

Figure  91:  Proximity  grouping  to  separate  types  of local  actions 

Another  example  of proximity  is seen  in grouping  the  language  icon  and  account  link 

action  together  as  a pair. White  space  separates  the  left-aligned  Tab  UI  component  located 

under  the  search  box  from  the  language  icon  and  other  personal  controls,  which  are 

perceived  as  a group  reaching  over  to the  cart  icon.  The  only interruption  is the  intentional 

placement  of the  “Try Prime”  advertisement  in this  cluster.  These  two  regions  in this  lower 

toolbar  area  have  sufficient  distance  between  them.  They will  not  be perceived  (gestalt)  as 

being part  of the same  control  cluster. 

Contrast 

The  next  layout principle  is the  use  of contrast  to  separate  regions  of different  purpose  and 

meaning. As shown  in FIGURE  92A,  contrast  is used in several  regions of the page.  The gradient 
background  going from  dark  to  light (top to bottom)  sets  a foundation  for contrast  between 
the  two  horizontal  regions  in the  screen  without  drawing  any  rectangular  boundary  lines. 
The  movie  objects  are  clearly separated  from  the product  offers  below. 

280 

UX  MAGIC 

Dark  background 

=  amazon 

fy  Ondiver  to 
© San Jose 95130 

New  Year  New  You 

Account  6 Lists 

Orders 

Try  Prime 

Buy 2 for $50 

Women’s  activewear 

~ 

Tech  sccessories 

Save  on  the  all-new  Echo  Dot.  Discount  reflected 

im  cart 

Refrew  your  workout  essentivis  for  2079 

i 

Ww 

See  more 

Gradient  to  less  dark  background 

Euctudes  tax 

Limited-ume  offer 

Shoo  now 

Figure  92a:  Contrast  provided  via  background  elements 

In  FIGURE  92B,  we  can  see  how  the  header  background  is a solid  color  to  differentiate 

itself  from  the  rest  of the  page  and  to  ensure  legibility  of the  UI  controls  placed  within  it. 

The  background  texture  of  the  movie  carrousel  regions  contrasts  with  the  header  area 

subtly but with  sufficient  differentiation. 

ELEGANCE 

281 

Header  -  Solid  background 

Carousel  -  Textured 

New  Year  New  You 

Account  & Lists 

Orders 

Try  Prime  ean 

=  amazon 
= 

©  Valve: 
to 
~  San  Jose  95130 

Bargain  finds 

Buy 2 for $50 

Women's  activewear 

Tech  accessories 

Save  on  the  all-new  Echo  Dot  Discount 

reflected  in  cart 

Refresh  your  workout  essentials  for  2019 

See  more 

Lirnited-tirne  offe 

Shop  now 

White  card  floats  in foreground  -  Solid  space  behind  photo 

Figure  92b:  Contrast  in the  foreground  elements 

The  white  cards  used  to  show  the  product  recommendations  contrast  with  the  darker 

gradient  background  behind  them.  Lighter  surfaces  will  always  be perceived  as  floating  in 

front  of darker  background  surfaces. 

Another  contrasting  element  in  this  Amazon  design  is  the  trapezoidal  shape  of  the 

movie  objects,  which  makes  them  distinct  from  the  rectangular  shape  of the  product  offer 

cards  as  shown  in FIGURE  92C. 

282 

UX  MAGIC 

=  amazon 

© Detiver  to 

San  Jose  95130 

Trapezoidal  region 

New  Yezr  New  You 

Account  & Lists 

Orden 

Try  Prime 

a 

Pa 

Bargain  finds 

Buy  2 for $50 

Women’s  activewear 

Tech  accessories 

Save  on  the  all-new  Echo  Dot.  Discount  reflected  in  cart 

Refresh  your  workout  essentials  for  2019 

Exctudes  tax 

See  more 

Umited-time  offer 

Shop  now 

Rectangular  region 

Repetition 

Figure  92c:  Contrast  in the  geometric  shapes 

Repetition  is  a  key  layout  principle.  An  example  appears  in  FIGURE  93.  This  is  clearly 

demonstrated  in the way  the movies  and the product  offers  are  grouped. 

ELEGANCE 

283 

=  amazon 

= 

b 

Detiver 
San  Jose  95130 

New  Year  New  You 

: 
® 

Account  & Lists 

Orders 

Try Prime 

‘Vlan 

Women's  activewear 

ey 

p 

Tech  accessories 

Save  on  the  all-new  Echo  Dot.  Discount  reflected  in  cart 

Refresh  your  workout  essentials  for  2015 

Set  more 

Excludes  tax 

Limited-time  offe 

Shop  now 

Figure  93:  Repetition  used  to  establish  group  set  membership  of objects 

Because  of  the  difference  in  shape,  the  movies  and  products  are  perceived  as  two 

independent  collections  even  though  they are  positioned  vertically  adjacent  to each  other. 

Alignment 

Accurate  alignment  to the visual  grid minimizes  both  perceptual  and  cognitive  load  for the 

user.  Consistent  and  tight  alignment  allows  the  user  to  quickly  interpret  the  placement  of 

global  and  local  actions  as  well  as  objects  in the page  with  no  side  distractions.  The  catalog 

content  semantic  region  uses a soft  grid to position  products  on  the  page.  Note  the  physical 
window  size has changed  so the responsive  grid increased  from  3 columns  in FIGURE  93 above 

to 4 columns  in FIGURE  94A  below. 

284 

UX  MAGIC 

New  Year  New 

¥ 

Header 

Account & Lists. 

Orders 

TryPrime. 

‘Cart 

Buy  2 for  $50 

Women’s  activewear 

4 

bi 

Sign  in  for  the  best  experience 
—\) 

Full  width 

1 by 4 wide 

:  * 

[  - 

Today's  deals  under  $25  see  ai  teds 

sod 
bat  bone 
! 
I 
1 

© 

At teed ack 

> 

Full  width 

—s 

| 

:  - 

Full  width 

2 by 2 wide 

FQ Pe 

we we we me ae ae ae i 
cee 
ee ewe eee 

Related  to  items  you've  viewed  sg 

mors 

t 

—— 

l 
l 
l 
| 
l 
| 
| 

Figure  94a:  Alignment  -  the  4-column  master  grid  with  some  object  spanning 

This  example  shows  that  certain  product  content  blocks  span  more  than  one  column.  It 
also  shows  that  the  4-column  grid does  not  extend  into  the  header  and  movie  promotional 
areas  in the upper  page  regions. 

In  FIGURE  94A  above,  the  notation  of the  grid  lines  is simplified  by not  annotating  the 
gutter  white  space  between  content  tiles/cards  within  each  region.  FIGURE  948  shows  how 
the  gutters  have  equal  spacing  both  vertically  and  horizontally.  Having  equal  vertical  and 
horizontal  gutter  padding  also  contributes  to a very polished  appearance. 

ELEGANCE 

285 

amazon 

‘oliver 
4 
San Jose $5130 

New  Year  New  Yo 

Account & Lists 

Ordern 

Try Prime.  \-/Gart 

‘as, 

Buy  2 for  $50 

Sign  in  for  the  best  experience 

Get  a  dornain  and 
start  your  website 
ee  w  th 
to 

ltteer 

en 

vertical  and 

_  horizontal 
~  “padding 
between 
cards  in grid 

Related  to  items  you've  viewed 

———--47—-— 

Figure  94b:  Alignment  -  symmetric  padding  inside  the  grid  between  objects 

Sloppy  spacing  between  grid  regions  reduces  legibility.  So  does  any  instance  of poor 
UI  component  or  content  alignment  within  the  grid  regions.  However,  column  width 
specification  is  not  required  to  have  equal  proportions.  Careful  use  of  uneven  column 
spacing  can  have a beneficial  effect  of guiding  the  user’s  eye  movement  across  the  page. 
The first  thing that the eye will land  on  is the non-uniform  region because  it is an  exception 
within  the  grid.  Gestalt  defines  how  we  first  perceive  that  which  is different  and  pops  out 
from  its surroundings. 

FIGURE  94c  shows  an  example  of an  effective  4-column  layout  for a media  website  with 
non-symmetric  column  widths.  It also uses  all bold  text  to create  an  obvious  differentiation 

286 

UX  MAGIC 

between  the  third  and  fourth  column  content.  This  example  uses  a combination  of a hard 
and  soft  grid.  The  spacing  between  the  photos  and  article  headlines  in  the  first  column 
creates  the perception  of four columns  in the page  layout. 

med 

Typically 
only used  for 
ia 
websites  or 
as  a soft grid 
inside  a 
shopping 
catalog  page 

a 

| 

The  Mets  Picked  A 

Bad Your To Try To 

LS 

INNOWINnGER 
ee  oF 

. 

Non- 
pier 
grid  adds 
visua 
tension 

| 

. 

Gutter  width 
is uniform 

WoNI 
PLEASANTON 

Figure  94c:  Hard/soft  4-column  grid  layout  with  non-symmetrical  spacing 

Tacko  Fall ts 
7-Foot-6.  And He's 

Swe  A  teen ond pares 

When  using  non-symmetrical  spacing,  it is even  more  important  that  the  gutter  width 
separating  the columns  be consistent.  If the gutter spacing were  inconsistent  in the example 
above,  it would  decrease  the elegance  of the layout  and  also  detract  from  its scan-ability. 

Text Alignment 

In  print  graphic  design,  many  different  text  alignment  styles  are  exercised  to  facilitate 
both  communication  and  artistic  expression.  In  printed  posters  and  restaurant  menus,  it 
is common  to  see  rotated  text  or  vertically  stacked  characters.  UI  graphic  design  takes  a 
more  restrained  approach.  An  overly  creative  on-screen  text  alignment  will  likely lead  to  a 
“motorcyclist  down”  emergency  call  on  the UX police band  radio  channel. 

Best  practice  UI guidelines  for on-screen  text  alignment  (in left-to-right  languages)  are 

as  follows: 

ELEGANCE 

287 

- 

Left  align: 

- 

- 

- 

- 

- 

- 

Page titles 

Widget  titles 

Screen  region  titles 

Ul labels  in lists, menus  and  tree  controls 

Textual  content  in table  columns 

Numeric-style  text  strings  (e.g., employee  number,  part number,  ID) 

> 

Center  align: 

- 

- 

- 

- 

Photo  captions 

Icon  captions 

Labels  inside  buttons 

Tabcontrol  labels 

- 

Right align: 

- 

- 

Numeric  content  where  the values  may total  (e.g., currency,  percent) 

Side-by-side  data  field  labels  (see FIGURE  96A) 

While  an  excellent  graphic  design  example  in most  cases,  Amazon  has  an  opportunity 

for improvement  as  shown  below  with  regard  to text  alignment.  The  region  frame  title  text 

of “Today’s  deals...”  is left-aligned,  per  the  guidelines  above.  However,  the  left  alignment 

was  suboptimally  applied  to  the  product  photo  captions.  FIGURE  95a  illustrates  that  the 

gestalt  principle  of proximity  for the position  of the price attribute  label  is violated.  The  user 

has  to visually  scan  across  several  products  to  determine  if the  $13.27  price  is for the  shoes 
or  the  electronic  item.  If the  price  text  were  center-aligned  under  each  product  photo,  the 
attribute-to-object  mapping  would  instantly  be  clear.  The  current  left-aligned  caption 
unnecessarily  increases  cognitive  load. 

288 

UX  MAGIC 

Today's  deals  under  $25  see  ati  deals 

$19.99 
aed 
Ce 

$5.36  -  $5.99 
Ends  in 435.48 

P 

$5.99 
GIS 

$14.99 
Baas 

Related  to  items  you've  viewed  sce  more 

Alignment  mistake 
Text  should  be center  aligned 

Quick  look 

Figure  95a:  Alignment  -  left  under  photo  causes  increased  cognitive  load 

Center  alignment  of text  labels  should  be reserved  for captions,  button  labels  and  tabs, 

as  well  as  for photos  and  icons,  as  shown  in FIGURE  95B. 

Print 

Art  Bear  Shanghai  Contemporary 

Figure  95b:  Center  alignment  for  photo  and  icon  captions 

Data  Entry  Field  Alignment 

Supporting  keyboard  data  entry requires  the combination  of a label  and a text  entry box.  UI 
guidelines  regarding  proper  field  label  alignment  have  evolved  over  the  decades  as  screen 
size  and  pixel  resolution  have  improved.  Today,  just  a few  label-field  alignment  patterns 
remain  in use.  The  most  common  approaches  are  illustrated  in FIGURES  96A  through  c.  The 

ELEGANCE 

289 

first two  examples  use  a static  layout where  the labels  and field positions  are  fixed.  The third 
example  describes  a  dynamic  approach  based  on  the  Google  Material  design  that  is more 
space-efficient,  which  gives it the advantage  on  small  displays  and  in responsive  web  pages. 

The  traditional  side-by-side  layout  is used  for large  displays,  particularly  in enterprise 
UX  where  professional  users  are  very  familiar  with  their  screen  layouts.  These  heavy 
screens  may be used  for hours  every  day. The  end user  may not  even  read  the labels  after the 
first  few weeks  on  the  job. They will  recall  what  every  field  contains  by its  position  in the 
keyboard  tabular  key order  or by screen  grid location. 

1 

Label  very  long bru; 

r— 

; 

~~  Label sho ey Fieldvalue2 a  a be 

Figure  96a:  Side-by-side  label  field  layout  (Static) 

In  the  side-by-side  layout  shown  in  FIGURE  96A,  the  label  should  be  right-aligned 

to  the  gutter,  which  creates  a  gap  between  the  data  entry  field  outline  and  the  label  text. 

Furthermore,  the  label  text  and  the  data  entry  text  should  be  bottom-aligned.  This  is 

one  of the  rare  exceptions  in  UI  graphic  design  where  right-aligned  non-numeric  text  is 

acceptable. 

The  static  side-by-side  approach  is  not  suitable  for  small  screens.  Mobile  phones 

typically  utilize  a  one-column  grid  when  in  portrait  mode.  Therefore,  with  mobile  data 

entry forms,  it is typical  to place the label  above  the field  as  shown  in FIGURE  96B. 

ey 

Field value az 

| 

ee ee 

Figure  96b:  Label-over-field  layout  (Static) 

In the  label-over-field  configuration,  the  label  text  should  left  align with  the  data  field 
text,  not  the  bounding  box  outline  of the  field  control  itself.  Best  practice  also  includes 
deemphasizing  the label  by making  it smaller  and  also  reducing  its contrast  level. 

The  dynamic  approach  to  label-field  alignment  contains  a micro-interaction  sequence 
that  changes  the position  and font  size  (and sometimes  font  color)  of the label  as  data  entry 
begins.  There  are  a few  variations  to  this  approach.  The  commonality  they  share  is that  a 
single  line  is used  to  represent  the  text  entry  location  and  the  label  sits  in the  data  entry 
region until the user  starts  to type. 

This  is illustrated  in the three-step  sequence  shown  in FIGURE  96C. 

290 

UX  MAGIC 

Rosenberg 

Figure  96c:  Label-over-field  dynamic  layout 

The micro-interaction  sequence  is as  follows: 

1. 

Initial  state—Full-size  label  text  sits  in the  data  field.  Both  line  and  field  text  are  a 
shade  of grey. 

2.  Micro-interaction 

- 

- 

- 

Trigger:  User  clicks  into  field. 

Rule:  Label  moves  up,  and  its font  size  is reduced. 

Feedback:  Cursor  is positioned  in newly  blank  field,  and  line  changes  to  darker 

shade. 

3.  Final  state—Darker  shade  of data  text,  darker  field  length  line,  small  label  in light 

grey  remains  above. 

Given  the elegance  and  compactness  of this  dynamic  approach,  it will  likely become  the 

default  approach  even  on  large  displays. 

Fonts 

There  is a long and  beautiful  history  of font  usage  in print  media  for posters,  music  album 
covers  and magazines.  Fonts  can  express  emotion,  and a skilled  practitioner  can  use  fonts  to 
articulate  a wide  range  of them.  Humor,  time  period,  aggression,  formality  and  gravity  are 
some  of the many  culturally  recognized  tones  that  fonts  can  convey. 

Font  choices  in print media  and  electronic  games  are  an  instance  of artistic  expression. 
In  software  interaction  design,  they  are  NOT!  Product  design  is  about  fitting  form  to 
function  so  that  millions  of users  receive  value  from  your  work  and  hopefully  compensate 
you  and the system  owner  proportionately. 

UX  font  choices  should  explicitly  reinforce  both  the  conceptual  model  and  the  screen 
information  hierarchy.  Font-sizing  decisions  must  also  consider  a  wide  range  of display 
sizes,  lighting conditions  and color  schemes.  For example,  white  text  on  a black background 
needs  a heavier  treatment  to be legible than  the reverse. 

ELEGANCE 

291 

Universal  Access 

In addition,  universal  access  legislation  in the  US  and  EU  dictates  that  users  with  reduced 
vision  must  be  able  to  operate  your  software  product.  Therefore,  UX  text  must  always  be 
legible  and meet  minimum  contrast  requirements.  The WCAG  2.0  universal  access  standard 
recommends  a minimum  contrast  ratio  of 4.5:1  for normal  text  and  3:1 for large text’.  When 
you place text  on  top of an  image,  you  should  use a contrast  ratio  of 7:1. 

WCAG  2.0  does  not  state  an  official  minimum  text  size,  but  16pt is generally  considered 
a  safe  starting  value®.  Font  size  is  a  bit  less  problematic  than  contrast  ratio  because  OS 
personalization  and  browsers  allow  the  user  to  increase  the  default  font  size.  However, 

when  this  resizing  happens,  it puts  additional  pressure  on  the graphic  grid design. 

Thank  the  Platform  Vendors 

The  good news  is that  the  operating  system  vendors  have  made a significant  investment  in 

their  default  fonts.  These  fonts  are  actually  quite  similar  in their  technical  properties—for 

example,  they are  all sans  serif. 

At the time  of writing,  the  operating  system  default  fonts  are  these: 

Apple 

- 

- 

Helvetica  Neue  (Mac) 

San  Francisco  (iOS phone  and  tablet) 

Google 

- 

Roboto  (Material  and Android) 

Microsoft 

- 

Segoe  UI  (Windows  10) 

Would  you  be  interested  to  know  why  every  platform  vendor  has  commissioned  their 
own  font  family?  Simple  economics.  They  don’t  want  to  pay  royalties  per  device  to  font 
foundry  companies  or to each  other. 

A best  practice  recommendation  is to  use  the  platform  font  and  not  expend  the  effort 
to  search  for alternatives.  Utilizing  the platform  font  is an  example  of good graphic  design 
hygiene.  If you are  sloppy and mess  up with  a cute  alternative  font,  everyone  will notice  and 
complain.  If your custom  font is incrementally  better,  no  one  will care. 

The most  expensive  solution  is to create  a custom  font.  Only vendors  with  deep resources 

292 

UX  MAGIC 

and  access  to  typography  specialists  can  afford  this.  Has  it been  done  recently?  Yes,  of 
course,  otherwise  I wouldn’t  bother  to  mention  it here.  SAP  has  its  own  font  named  “72.” 
Refer  to  the  SAP  Fiori  UI  guideline  for  details’.  I think  it looks  good.  The  determination  of 
whether  it is significantly  better  than  the various  platform  defaults  is an  exercise  left to the 
reader.  Using  it does  make  SAP  software  on  every  platform  look  just  a bit  more  consistent 

from  a branding  perspective  in all their  airport  posters  we  see  globally. 

Now  that  we  have  passed  through  the  politics  of major  software  houses  pushing  their 

own  fonts,  let’s  review  some  typography  fundamentals.  Following  that,  we  will  touch  on  UI 

guidelines  for  choosing  a  set  of font  properties  and  their  incorporation  into  an  IxD  visual 

language. 

Font  History 

There  are  six  generic  font  categories*,  but  only two  are  generally  applicable  to  UI  graphic 

design. As shown  in FIGURE  97, the UI-relevant  font  categories  are  oldstyle  and  sans  serif. 

Olds tyle  ———————>  Journalism  content  only  (5%) 

Stab-serif 

S a N S  ser i  —  > UI structure  & components  (95%) 

BECORSHVE— 

Figure  97:  The  font  groups  for print  media 

The  key difference  between  the  applicable  on-screen  font  categories  is the use  of serifs 
in  the  formation  of individual  characters.  A serif  is an  adornment  to  the  font  shape  that 
highlights  the  top  and  bottom  of  each  character.  Its  purpose  is  to  assist  eye  movement 

ELEGANCE 

293 

from  letter  to  letter  over  long  sequences  of characters  by forming  virtual  top  and  bottom 
bounding  lines  (gestalt  applied  here).  Fonts  that  don’t  contain  any character  adornment  are 
called  “sans  serif”  (meaning  in Latin  “without”  serif).  Sans  serif fonts  are  easier  to read  on 
digital  displays  for short  blocks  of text  such  as  button  labels  and  region titles.  They are  also 
less  formal  in style aesthetically. 

All the  standard  OS platform  fonts  are  sans  serif.  Ninety-five  percent  of the time,  this  is 

the only category  of font which  is appropriate  in user  experiences. 

Fonts  from  the  oldstyle  family  are  appropriate  for long journalistic  sections  of text,  as 
can  be  seen  in newspaper  and  magazine  websites.  A good  example  of both  serif  and  sans 
serif font  usage  within  the same  online  media  site  appears  in FIGURE  98. 

as 

%n) 

my 

The Vatwe  of Inconvenient  Design 

@ 

Long  article  -  Serif font 

D 

as 

ee 
ehaks 

Medium 

wOWL 

’ 

R 

" 

: 

How  to develop  an  eye for Design 
When 

" 

¢ 

vt 

Kathinen  Warmer  in  UX 

Catlentwe 

Site  N avi ga t ion  S ans  s 

The Office of the  Future —Brought 
You by Microsoft 

+  Uleroft  in  The  Upgrade 

What it's Like Working  as an Amazc 
Flex Delivery Driver 

Brenda 

OConme 

«  Onelere 

vor] 

¥ 
i 

: 

H 

The Value  of Inconvenient  Design 

(2 jesse  Weaver 

(Fallon 

} 

1926,  the  last  remaining  wolves  were  killed  in  Yellowstone  National 

In Park.  It was  the  outcome  of  a centuries-long  campaign  to  rid  North 

America  of  its  wolf  population 

Wolves  were  viewed  as  a  nuisance.  They  killed  valuable  livestock  and  created 

a  barrier  against  our  drive  to  conquer  the  West.  Our  bid  to  eradicate  them  was 

swift  and  effective  but  carried  unexpected  consequences. 

In Yellowstone,  removal  of  the  wolves  resulted  in  reduced  pressure  on  the  elk 

population,  triggering  a  cascade  of  ecosystem-wide  devastation.  The  growing 

elk  herds  decimated  willow,  aspen,  and  cottonwood  plants,  which  caused 

beaver  populations  to  collapse.  This  cascade  of events  changed  the  trajectory 

and  composition  of  the  park's  rivers  as  banks  eroded  and  water  temperatures 

rose  from  reduced  vegetative  cover.  As  a  result,  fish  and  songbirds  suffered 

Figure  98:  Serif  font  used  in  Medium  website  for content  but  not  UI  controls 

The  Medium  site  uses  a  sans  serif  font  for  UI  controls  and a serif  font  for  article  body 
text.  The  titles  and  gist  of the  articles  offered  on  the  landing  page  are  designed  for  quick 
scanning.  The sans  serif font  supports  rapid eye movement  throughout  the portal archetype 
page  on  the  left.  The  serif  font  supports  the  prolonged  visual  traversal  through  a  multi- 
screen  article  one  line  at a time. 

Font  Theory (Properties) 
Fonts  have  typographical  properties  that  can  be  used  to  visually  reinforce  the  conceptual 

294 

UX  MAGIC 

model  as  well  as  the  page  information  hierarchy.  Variation  in  the  combination  of  font 
properties  can  communicate  a  type  of control  behavior,  content  or  navigation  direction. 
However,  the  differences  in  these  properties  need  to  be  significant  enough  that  they will 
be noticed.  Small  differences  in font  properties  will  not  be noticed  or will  be interpreted  as 
sloppiness  in execution. 

Font  properties  should  not  be  selected  for  artistic  effect  in  IxD.  The  only  exception 
is if the  company  brand  utilizes  a  logotype  (e.g.,  Xerox  or  Google),  in which  case  the  font 
properties  of each  individual  letter  will be protected  as  a registered  trademark. 

The  five typographic  properties  that  can  be used  to encode  IxD  semantics  are  these: 

Size 

Weight 

Structure 

Form 

Color 

- 

+ 

- 

FIGURE  99 illustrates  how each  of these  five properties  varies  in its singular  dimension.  In 

practice,  to  encode  meaning  through  typography,  multiple  properties  will  be concurrently 

adjusted. 

Size 

Pa SAS title  (40 pt) 

Section  title  (32pt) 

Me 

nu  (20pt) 
2 
Tab  level  (16pt) 

Body/label  text  (12pt) 

inline  error 

(LOpt) 

Color 

Link  (blue) 
Error text  (red) 
Labels  (black) 

CTA  buttons  (white) 

Weight 
Source  Sans  Pro  Light 
Source  Sans  Pro  Regular 

Source  Sans  Pro  Semibold 
Source  Sans  Pro  Bold 

Source  Sans  Pro  Black 

Structure 

Italic 

Strkethreveh 
Underline 

Form 

ALL  CAPS 

all lower  case 
Wide  spacing 
CamelCase 

Figure  99:  Typeface  property  examples 

ELEGANCE 

295 

Even  when  wisely  constrained  to the  default  operating  system  font,  these  five property 
dimensions  are more than sufficient to create meaningful differentiations  through text-style 
visualization.  Some  UI  style  guides  (see  the  next  chapter)  make  explicit  recommendations 
regarding  these  property  dimensions  both  for use  individually  and  in combination. 

Anatomy  of a Ul Font  Specification 

The  creation  of a  UI  font  style  specification  should  be  the  responsibility  of a professional 
graphic  designer.  Remember,  they pilot the graphic  starship. As an  interaction  designer,  you 
need to understand  the logic behind  the font specification,  apply it correctly and keep the UX 
from  straying  off the consistency  map  as  developers  start  to code. 

FIGURE  100A  contains a partial  font  specification  that  utilizes  combinations  of the  size 

and weight  properties  assigned  to different  UI controls,  labels  and  region titles. 

e 

24p Titles,  Large  Instructions 

pe 
- 

- 

ee  Mle  Robotn  Lent 
Table  Title  =  Roboto  Light 

All  page  elements  have  different  names  to 
————_—————  future  proof the  CSS  even if the  font  size  and 

Large  =  Roboto  Light 

weight  are  the  same  today 

e 

 18p Header,  Tabs,  Widget  titles 

- 

- 

Header  Lt =Roboto  Light 

Header  Med  =  Roboto  Medium 

-  _ Title Tools  Lt=  Roboto  Medium 
- 

Tab  Lt=Roboto  Light 

Tab  Med  =  Roboto  Medium 

: 

Widget  Heading  =  Roboto  Medium 

- 

- 

e 

14p  Default  content 

- 

- 

Default  Lt  =  Roboto  Light 

Default  Med  =  Roboto  Medium 

¢ 

 10pLabels,  Inline  error  message 

- 

- 

Label  Lt =  Roboto  Light 

Error  Lt=Roboto  Light 

Tabs  names  need  two  different  weights. 
One  for  non-selected  and  the  other  for  the 
selected  state.  Font  used  in  conjunction  with 
a color  highlight  underneath  as  well. 

Figure  100a:  Simple  subset  of a  font  specification 

In  this  example,  two  important  execution  details  stand  out  if you  look  closely  at  the 
blue  annotation.  The  first  is that  every  UI  component  that  requires  a font  specification  has 
a unique  name  in the  stylesheet.  Although  the page  title  and  table  title  share  the  same  size 
and weight properties,  they are  called  out  individually  in the CSS  so  that  adjustments  in the 
future  to either  do not  require  recoding  screens.  Another  detail  that  stands  out  is that  some 
components  need  more  than  one  set  of font  property  values.  For  example,  Tab  UI  controls 

296 

UX  MAGIC 

have  a  selected  and  a  non-selected  state.  In  this  specification,  dynamically  switching 
between  the light and medium  font weight helps visualize  this difference.  Buttons  and icons 
also  need  an  on-hover  state  as  well  as  a selected  state  so  they may  have  more  than  one  font 
specification. 

Red-line  examples  like those  contained  in FiGuRE  100B  below  are  included  in the graphic 
design  system  to  complete  the  font  specification.  Color  attributes  are  usually  included  at 

the  same  time.  For  example,  in the  annotation  on  FIGURE  100B,  the  technical  definition  of 

“Tab  LT WHITE”  is actually  two  instructions  to  designers  and  developers.  It means  use  the 

Roboto  Light  weight  with  the  color  value  of WHITE  because  the  text  element  sits  in a grid 

region with  a dark background.  The tab controls  inside  the page  use  Tab  Lt BLACK  since  they 

sit on  a light-grey  surface. 

f 

Cota 

tte 

Tyahee Site  OEY 
ortabte 

cokaras 

Gehan 

LO (iNe 

ye  bonis 

LOS 
neces 

ae 

ie  ae 

able 

table  title 

tit! 

1 

 csmemeinens  feed  { han 
; 

bat  pasacve 

Ba  cr  ae 

cae 

" haat  1s 
lige 
aeaget 

~ 

‘ 

a Se 

sere 

— 

8 

Combined  font & color 

uma 

board  «=§ 

C@ePulse™ 

Treatment 

Degnoss 

Surwworst 

Pp, 

information 

——— 

Defeut Lt BLACK 
Med HEADER 
Oefaut 

ry 

~~) 

Be 

Rectan 

Labet Lt LABEL 

Defaut  Lt  BODY 

Figure  100b:  Example  font  specification  at the  widget  and  archetype  levels 

Fonts  in Practice 

The  best  way  to  understand  the  practice  of font  specification  is to again  look  closely  at the 
same  commercial  examples  we  used  to illustrate  the layout principles.  The  FiGuRE  101  series 
annotates  those  same  screens  with  regard  to  their  font  property  choices.  The  first  is the 
Amazon  home  page  example  shown  in  FiGurRE  101A.  In the  upper  right,  the  tagline  banner 

ELEGANCE 

ASM 

“New  Year  New  You”  has  the  modified  font  form  of wide  spacing.  Throughout  the  page,  it 
appears a single  font  is  used;  however,  there  are  intentional  differences  in  capitalization 
structure.  Movie titles  display in all capital letters, which  gives them a stronger presentation, 
while  in the product  section  only the  first  letter  of each  word  of a text  string  is capitalized. 
The banner  PRIME  ORIGINALS  utilizes  both the all-capital  letters  form  and the wide  spacing 
structure.  While  these  are  subtle  font  form  and  structure  differences,  they  provide  clear 
differentiation  between  page  regions  and  purpose.  There  are  no  arbitrary  or  accidental  font 
decisions  in this  page. 

Wide  spacing  & all caps 

Wide  spacing  font  structure 

Detver 

=> 
to 
\  San  Jose  95130 

@ 

Account  & Lists 

Orders 

Try Prime 

0, 

rv  Car 

asta 

Buy  2 fr  $50 

} , 

epee 

rr 

Movie  titles 
all  words 
waa 

Products 
e-first  letter 
© capitalized 

Figure  101a:  Amazon  font  property  choices 

LinkedIn  displays  a lot  more  variation  on  their  main  page  than  Amazon.  This  is shown 

in FIGURE  101B.  The  first  thing that  catches  the  eye  is that  the  simple  line  of advertising  text 

under  the header  is all bold  weight  and  uses  two  colors.  It is the most  aggressive  use  of font 

combination  on  the page  other  than  the username  in the left-side  profile block  region. 

298 

UX  MAGIC 

@  Stari a post 

® 
oe 

3 
a 

a 

n 

Linea 

Advertisement 
in all bold  font 

What people are talking  about now  = 

»  ECB shetts gears on growth prospect 

1 

ayo 

+ 

1084 

satin 

San Francisco's  cilonawe  madness 

i  sgn  24821 

roaciers 

wy 

. 

="  |< teenamnontnnmmne  1 Object  bold 

a  ne  me 
ey  emt 

scene 

—— 
Bold  blacka)  +s  _ | senteicemtecmtentanepwemens  | poems 

Attribute  label  —_. 

small  gray 

Attribute  value 
small  blue 

vdiciebebisassih 

black 
Atinb:  email 
gray  lower 
case 

Figure  101b:  Linkedin  font  usage 

There  are  quite  a few  objects  on  this  page  including  my  consulting  business  name  and 

the  news  articles  list  on  the  right  side.  Font  color  choices  include  grey  for  labels,  blue  for 

attributes  that  are  clickable  to drill  to analytics  detail,  and black for headlines.  The blue CTA 

button  in the center  of the page  appears  to be using a different  font from  the rest  of the page, 

or perhaps  its contrast  is just weaker  because  of the white  text  on  a dark-blue  background. 

FIGURE  101C  shows  an  interesting  choice  made  by eBay.  The  location  of  the  Tags  UI 

component  (underneath  the  search  box)  is sitting  in  a  semantic  grid  location  commonly 

associated  with  the  Tabs  UI  control  placement.  In  order  to  support  their  layout  decision, 

the tags are  displayed  in blue with  an  all-lower-case  form.  If these  were  tabs  (not tags), you 

would  expect  the text  to have  the  first-word-capitalized  form.  Without  the  label  “Related:” 
on  the  far  left  in a different  color,  it would  be  even  harder  to  interpret  what  is going  on  in 
this  screen  region. 

ELEGANCE 

299 

Hit  Skgn  #  oF  register 

Daily  Cents  | Git  Cards  | Help  & Contact 

All lower  case|  COAY  =3%- 

for  tags 

ebay  You'll love our money back uarantee. 
d  te 

™ 

Learn more + 

Advertisement  font 

Money  Back 
Guarantee 

Some  link 
actions  are  not 

x 

blue 

AB Listings 

Accepts  Offers 

Auction 

Buy  H Now 

Condition  + 

Delivery  Options  » 

755  resutts  7  Save this search 

G2  Find a car or truck 

a 

Any  Distance 

ZiP Code 

96192 

2018  Ferrari  488  GTB  Coupe 

_ 

$279,000.00 

Figure  101c:  eBay  font  usage 

One  thing  that  stands  out  on  the  eBay page  is the  “Money  Back”  advertisement,  which 

is in a different  font  with  a bold  weight.  Another  oddity  in this  implementation  is that  the 

two  CTA buttons  are  not  consistent  in font weight or in background  color.  The Search  button 

is on  a blue  gradient  with  a bold  text  weight.  Finally,  in the  left  filter  panel,  the  text  action 

button  for  “see  all”  is not  blue  as  you  might  expect.  Its  behavior  is to  open  a popup  dialog 

with  more  attributes  to  choose  from.  There,  not  using  blue  is  semantically  appropriate 

because  it is not  a hypertext  link. 

In  our  final  font  example,  PayPal’s  home  page  demonstrates  several  font  property 

choices  we  have  not  seen  before.  In FIGURE  101D  the  header  area  menus  have  the all-capitals 
form,  while  the  tabs  at  the  bottom  use  the  first-letter-capitalization  form.  The  company 
name  is spelled  with  a  camel-case  form.  This  means  there  is an  extra  capital  letter  in the 
middle  of the  text  string  (like  the  hump  on  a  dromedary’s  back  from  which  this  term  is 

derived). 

300 

UX  MAGIC 

All  upper  case  slightly  bigger 

P PayPal 

- 

© 

GQE==,®  controls 

First  letter  caps  in  menu 

There's  a  lot  that  PayPalican  do  for you.  @ Body  header? 

Company  name  is “camel”  case 

Figure  101d:  PayPal  font  usage 

With  regard  to  font  size,  weight  and  color,  there  are  intentional  differences  and 

similarities  in  the  choices  marked  as  1  and 2 in  the  figure  above.  My  own  interpretation 

(because  I don’t  have  access  to  their  specs)  is as  follows: 

1.  Same  font  and  same  size  with  a  lighter  color  shade  inside  the  CTA  button  than  is 

used  for the  tab UI control  at the bottom. 

2.  Same  font,  different  weight  in these  locations.  It is light weight  in the  center  of the 
page  and  regular  weight  above  the  tabs.  Both  locations  may  have  equal  contrast 
because  the light text  sits  on  a dark photo  background. 

It might  seem  like  there  are  a lot of font  property  variations  within  a single  page  in the 
preceding  examples.  However,  these  choices  are  intended  to differentiate  the  semantic  grid 
regions  as  well  as  the  items  in them  that  represent  objects,  actions  or  attributes. 

ELEGANCE 

301 

PayPal  has  a custom  font  called  “PayPal  Sans,”  which  shows  up clearly  in  FIGURE  101E. 
Its  typographic  characteristics  are  optimized  for the  display  of numeric  information.  You 
can  also  see  in this  screen  that the height of numbers  is taller than  the text  in the same  line 
items. 

Start  ‘eee  End  wal 
05/08/19 

[Es  osvoe/19 

; 
j 
ees 

Search  activities 

All transactions  © 

Completed 

JUL 
20 

eBay  -  Smithsburg  Country  Auction  (catdadsells147) 
Payment 

® eBay  -  Smithsburg  Country  Auction  (catdadsells147) 

( track Shipment ) 

JUL 
11 

JUL 
03 

Wikimedia  Foundation,  Inc. 
Payment 

AXS  Group  LLC 
Automatic  Payment 

JUN  _ DigitalRiver  US  Inc 
13 

Automatic  Payment 

MAY 
28 

Best  Bee  Brothers,  LLC 
Payment 

_ 

~ 

© ( Split  this  ) 

LOG  OUT 

] 
1Q  | 

-  $38.82 
Retail 

-  $52.00 
Donations 

-$12560 
Entertainment 

-  $59.99 
Software 

-$55.19 
Business  Supplies 

} 

| 

| 
| 
) 

| 

Figure  101e:  PayPal  custom  font  (PayPal  Sans) 

Follow  the  1-2-3  Rule... 

The  overuse  of font  property  combinations  in  size,  weight,  structure,  form  and  color  can 
compromise  the  UI  graphic  design  quality  of a commercial  product  just as  quickly  as  it can 
devalue  a small  student  portfolio  piece. 

Practical  guidance  for those  without  a graphic  design  MFA  can  be found  in the  title  of 
the HBO  sitcom  “Curb Your  Enthusiasm.”  Restrain  your font property  selections  to what  my 

302 

UX  MAGIC 

students  affectionately  refer  to  as  Rosenberg’s  1-2-3  font rule;  use  only 1 sans  serif  font  in 2 
weights with  no  more  than 3 sizes. 

The  weight  choices  must  be  separated  by more  than  one  level.  Roboto  Light  paired 
with  Roboto  Medium  is OK.  Roboto  Light with  Roboto  Regular  is not  different  enough  to be 
kosher.  The  same  significant  distance  theorem  should  be  applied  to  font  size  selection  as 
well.  A size  difference  of three  points  between  choices  is the  minimum.  A difference  of four 
points  or more  is better. 

Remember  that  the  colors  selected  for  text  elements  must  always  have  consistent 

meaning  in support  of the conceptual  model  semantics  for all UI controls  and their  labels. 

Finally,  it bears  repeating  that  you  should  use a serif  font  if, and  only  if, you  have  a 
large  region  of journalistic  text.  And...  you  should  only apply  it to  the  article  title  and  body 

content,  not  to any embedded  UI controls  surrounding  the article  frame  such  as  likes,  social 

sharing  or  discussion  threads  for feedback. 

Color 

Color  choices  can  make  or  break  a  user  experience!  Overuse  and  poor  color  selection  are 

frequently the result  of  a UX amateur  expressing  an  artistic  point of view instead  of selecting 

colors for functional  fit to purpose.  Choose your motorcycle  colors  carefully to avoid collateral 

damage. 

Best practice  IxD process  is to first define  a greyscale  palette with  sufficient  contrast  that 

a totally  color-blind  person  can  recognize  the  differences  in  level  when  applied  to  screen 
regions’  backgrounds  and  foreground  GUI  elements.  Doing  this  serves  two  purposes.  First, 
you will  ensure  that your  graphic  design  can  meet  universal  access  regulations.  Second,  you 
will  ensure  that  it can  be successfully  themed  for alternative  branding  via simple  stylesheet 
changes  without  any loss  in legibility. 

In the following  section,  we  will  explore basic  color theory relevant  to UI graphic  design. 
After that, we will look at how some  contemporary  web services  have applied color in practice. 
The  selected  example  screens  all utilize  color  as  part  of their  corporate  brand  theme.  Brand 
colors  are  important  for  marketing.  They  are  of secondary  importance  to  the  use  of color 
in supporting  the  information  hierarchy  and  IxD  semantics.  You  may  apply brand  colors  to 
UI  controls  and  screen  content  for  semantic  purposes  only under  professional  supervision. 
Some  corporate  brand  guidelines  allow  this.  Others  do not. 

ELEGANCE 

303 

Basic  Color  Theory 

The  standard  color  wheel  is  the  classic  way  to  explain  color  theory.  It  starts  with  the 
equidistant  pure  colors  of yellow,  red  and blue  spaced  120  degrees  apart  as  shown  in FIGURE 
102A.  The  secondary  colors  of green,  purple  and  orange  lie in between.  The blending  of these 
primary  and  secondary  colors  completes  the wheel  and yields  a palette  of 12 pure  colors  that 
humans  with  normal  vision  can  discern  as  unique. 

Primary 

Secondary 

Full color  circle 

Red 
Yellow 
Blue 

Green 
Purple 
Orange 

[J he 

Black  & White 
are  not  colors 

Figure  102a:  Standard  color  wheel  construction 

Black  and  white  are  not  colors!  They  can  be  used  safely  with  any  actual  color 

combinations. 

Colors  that  sit  exactly  across  from  each  other  in  the  wheel  are  described  as 

complementary.  They  will  be  the  most  reliable  choices  to  ensure  visual  differentiation. 

This  is illustrated  in FIGURE  102B.  However,  note  that  the  inability  to  differentiate  between 

red  and  green  is  the  most  common  form  of  color  blindness.  Even  though  they  make  a 

complementary  color  pair,  about  six  percent  of the  male  population  will  have  difficulty 

telling them  apart  on  screens. 

Ba me Blue  & orange 

| (a Red  & green 

el Be Yellow & purple 

es ee Lime  green  & violet 

a | Bluish-purple  & yellow-orange 

hae ka Aqua  & red-orange 

304 

UX  MAGIC O 
O 
O 
O 

Figure  102b:  Complementary  colors  are  180  degrees  apart 

Color  triads  are  defined  as  colors  that  are  separated  by 120  degrees  in the  color  wheel. 

These  are  still  far enough  apart  to be differentiated  by humans  with  normal  vision.  FIGURE 

102c  shows  examples  of two  sets  of color  triads  out  of a possible  set  of 4 rotations. 

ee FSI eal Red,  yellow,  blue 

Pie| Ke | mad Red-orange,  lime-green,  bluish-purple 

Figure  102c:  Color  triads  are  at 120  degrees  on  the color  wheel 

ELEGANCE 

305 

When  two  sets  of complementary  colors  are  utilized,  this  is called  a tetradic  color set.  For 
screen  legibility,  it is best  to keep the  color  selections  separated  by 90  degrees  as  shown  in 
FIGURE  102D. 

ee ma Bluish-purple  & yellow-orange 

wl ei Red  & green 

Figure  102d:  A Tetradic  color  set  (two  pairs  of complementary  colors) 

There  are  limited  cases  in UI  graphic  design  where a set  of analogous  colors  is utilized. 

Analogous  colors  sit adjacent  to  each  other  on  the color  wheel  as  shown  in FIGURE  102E.  The 

most  common  use  of adjacent  colors  is for data visualization  within  certain  chart  types. 

Human  perception  of  color  differences  is  highly  dependent  on  the  size  of  the  color 

patch,  distance  between  color  samples  and  the  saturation  of the  color  itself®.  Therefore,  UI 

elements  (or chart  bars)  that  use  analogous  colors  need  to be placed  contiguously  for users 

to  reliably  perceive  them  as  unique.  This  type  of color  palette  construction  is best  left  to 

professional  graphic  designers  because  to  be  effective  color  saturation  should  also  be 

adjusted. 

306 

UX  MAGIC 

ES ae ee Aqua,  green,  lime-green 

bx ie Exe Yellow-orange,  orange,  red-orange 

Figure  102e:  Analogous  colors  (next  to  each  other  on  the  wheel) 

Pure  colors  are  referred  to  as  the  hue.  Adding  white  to  lighten  them  creates  a variant 

referred  to  as  a tint.  Adding  black  to  the  pure  color  creates  a variant  referred  to  as  a shade. 

These  relationships  are  seen  in the  concentric  color  picker widgets  of many  digital  tools  as 

shown  in FIGURE  102F. 

Shades 

—Hues 

Tints 

Figure  102f:  Shades  and  Tints  by adding  black  or  white  to  a  pure  color  hue 

In  IxD,  the  risk  of disaster  increases  with  each  color  addition  to  the  UI  palette.  Think 
of each  color  as  increasing  velocity  when  riding  a  motorcycle  in  the  rain.  “Less  is more” 
remains  the guiding wisdom  (per Ludwig Mies  van  der Rohe”)  when  constructing  a UI color 
palette. 

ELEGANCE 

307 

Emotion 

The  hue  of  a  color  implicitly  communicates  emotion  and  can  explicitly  communicate  IxD 
semantics  as  well.  The  implicit  cultural  interpretation  of any  specific  hue,  as  well  as  black 
and  white  varies  with  national  culture;  so,  some  caution  is  advised  here.  In  some  global 
regions—for  example,  Asia—red  is a happy color and associated  with holidays  and weddings. 
In driving,  it means  “stop.”  White  and  black  are  both  used  to  symbolize  death  in different 
parts  of the world.  However,  the ubiquitous  presence  of the  Internet  is starting to minimize 
the cultural  offense  that  might be taken  to any color,  at least  among  digital natives. 

Nonetheless,  every  IxD  color  choice  must  be  considered  from  the  dual  perspectives  of 
culture  and UX semiotics.  FIGURE  103  presents  one  assessment  of anticipated  color  emotions 

for UX design. 

ESE SERRE 
Se  Se  re  |  ee  ere 

Positive  & neutral  colors 

Error  & warning 

Figure  103:  Emotional  range  of colors  (from  Oracle  Alta  UI  guidelines) 

When  both  dimensions  are  seen  through  the lens  of Western  culture,  the  standard  hues 

are  often  interpreted  as  follows: 

Cultural  communication  (branding) 

Red  =  hot  or  fast 

Blue  =  cool 

Green = friendly 

Purple  =  childish  or  humorous 

Yellow  =  joyful  or happy 

IxD  communication  (functional) 

Red  =  error  or  caution,  stop 

Yellow  =  warning 

Green  =  confirmation,  go 

Blue  =  neutral,  no  message 

The  most  important  aspect  to  consider  is how  color  coding  communicates  interaction 
grammar  and  information  hierarchy.  Colors  combine  with  fonts  and  layout  to  form  the 
overall  UI  visual  system.  In  practice,  you  can’t  isolate  them  entirely.  One  important  side 

308 

UX  MAGIC 

effect  to  watch  out  for  is that  branding  colors  do  not  conflict  or  contradict  colors  that  are 
mapped  to a functional  purpose. 

UI Color  in Practice 

Interaction  designers  who work in medium  to large-size  teams  will likely be constrained  to a 
predefined color palette optimized for  both corporate branding and UXvisual  communication. 
These  decisions  will  be part  of a larger visual  system  documented  in a UI style guide.  Style 
guides  are  the focus  of the next  chapter.  Even  with  a style guide in place,  it’s still  important 
to  understand  UI  color  best  practice  because  exceptions  will  occur.  Also,  constraints  on 
color  selection  will  vary  across  the  consumer,  enterprise  and  medical  software  domains. 

For  example,  most  medical  products  will  have  a very  limited  UI  color  palette.  They will  only 

use  the  color  red to  indicate  a warning  such  as  an  out-of-range  lab  result  or  an  emergency. 

The  use  of red  as  a branding  color  in a medical  product  could  result  in human  factors  safety 

issues. 

The  FIGURE  104  Series  that follows  demonstrates  how the same  consumer  service  screens 

we  have  explored  for grid layout  principles;  font  usage  and  screen  archetypes  have  applied 

(or ignored)  UI best practice  in their  color  palette  choices. 

Amazon’s  home  page,  while  having  a  distinct  personality,  displays  a  restrained  use  of 

color.  Blue  is used  for  highlights  and  links  and  also  as  part  of the  corporate  logotype  for 

Prime.  A light-orange  color  fills  the  call  to  action  (CTA)  button  background.  In  FIGURE  104A, 
orange  is only seen  in the  search  icon  button.  However,  it does  appear  consistently  across 
the  service.  This  is an  example  of  acomplementary  color  selection.  These  two  colors  should 
never  be confused  and  are  far away  from  the major  color-blindness  pairs. 

=  amazon 
— 

© Oeliver  to 

San  Jose  95130 

ELEGANCE 

309 

New  Year  New  You 

Account  & Lists 

Orders 

Try Prime 

Nef con 

“a 

Buy  2 for  $50 

Tech  accessorie 

Save  on  the  all-new  Echo  Dot.  Discount  reflected  in  cart 

Refresh  your  workout  essentiats  for  2019 

Excludes  tax 

See  more 

Limited-time  offer 

Shop  now 

Complementary,  Black  and  White 

Figure  104a:  Amazon  complementary  color  usage 

One  reason  to  have  a limited  color  palette  in  eCommerce  is  that  the  heavy  usage  of 
product  photos  adds a lot  of color  to  the  page.  UI  and  brand  colors  could  be  overshadowed 
by the photographs.  FIGURE  104B  shows a catalog  page  in which  an  additional  color  has been 
added.  Green  is  used  for  an  advertisement  background.  The  green  sits  90  degrees  away 
on  the  color  wheel  from  the  axis  of the  baseline  complementary  color  selection.  You  can 
consider  it a  partial  tetradic  color  choice,  using  the  terminology  introduced  in  the  theory 

section  above. 

UX  MAGIC 

310 

amazon 

©  Bon Toss 05130 

Bargain  fieds 

Buy  2 for  $50 

Partial 

Tetradic 

Related  to  items  you've  viewed 

1 STOVES 
iv ee@eeec 
cFQ as 

Sex 

Figure  104b:  Amazon  partial  tetradic  color  selection 

This  screenshot  also  demonstrates  a prominent  use  of the blue background  color  for the 

local  CTA button  within  the  green  advertisement  region. 

LinkedIn  takes  a  different  approach  to  color  practice.  They  define  their  branded  UI 

based  on a single  color,  blue.  As  FIGURE  104¢  shows,  their  palette  uses  blue  shades  in  the 

foreground  for the button  fill color  and  blue  tints  in the background  to  define  regions  such 

as  the  search  field  and  the  “write  an  article  region.” 

ELEGANCE 

311 

SLED IT Forecast 2019-24 -  [Free Report] Get an edge on winning IT projects-download  the report today!  Ad 

aS  ee e  mate acon 

UX  Professor, 

Consuite 
Design 
former  Global  UX  Executive 

Whe's  viewed  your  profile 

326 

Views  of  your  pest 

3.829 

©  See ali Premium  features 

8] rCDOUX  Consult... 

Page  activity 

Recent  visitors 

° 

c 

‘Share  an  update 

Recent 

BS  Leading  UX  &  Ut  professio... 

2%  Premium  Caree  Group 

BS  UX  /  CX  / Product / Strategy 

@Y  UIDC - User  interface  Des... 

A  Mobile,  Wearable,  anc ve... 

Orowas 

#%  Leading  UX  &  UI  protessio... 

BS  Premuum  Career  Group 

Kei) 

What  people  are  talking  aboutnow  © 

©  ECB shifts gears on growth prospect 

aa 

Bh  ago  + 

1,084  readers 

©  San Francisco's  millionaire  madness 

ah 

ago 

«  7821 readers 

a 

©  Employees  revolt over bank's  WFH  ban 

| Bs | 

Sort  by:  Tep  ¥ 

Eliad Goktwasser OE  | hem posts 

Gh  aga  +  24.499  readers 

Michaei  Brown » st 
Delivering cn @  promise to athietes 
td 

@  DICKS  Sport 

ng  Good 

| want to give @  shout out to the amazing  team  | get to work with everyday,  and 
today 8  special recognition  goes to Kevin Voller for being a  great mode! around 
the craft of design and the community. 

$06  More 

wealth hit by stock rout 
©  Household 
1  reactors 

Ah  ago + 3.22 

rules are set to change 
©  Overtime 

On 

GO  +  12,884 rom 

as 

cers 

Show  more  ~ 

@f 

Darntel,  explore  relevant  opportunities 

with  Sentieo 

|  Follow | 

MM cearnine 
Advance  Your  Career 

@ 

the pain ~~'-*~ 
identity 
Watch real user! ©  Messagi 

Shades  and 
a  tints  of blue 

Figure  104c:  LinkedIn  style  using  shades  and  tints  of blue 

235 

An  example  utilizing  conflicting  shades  and  tints  of  the  same  color  appears  in  the 

eBay  screen  captured  for  FIGURE  104D.  Here,  green  is the  thematic  color  for the  rectangular 

content  section  directly  below  the  Tabs  UI  control.  It is  also  the  background  color  of the 

circles  defining  additional  product  categories  in  the  lower  region  of the  page.  This  is not 

good color  practice!  It looks  like  a child  decided  to use  every  green  crayon  in a large box set. 

S12 

UX  MAGIC 

Hit Sign i  or register 

Daity  Deals | Git Cards | Help & Contact 

ebay  ebb + 

Search  for  anything 

Home 

©  Saved 

Motors 

Fashion 

Bflectronics 

Collectibles  6 Art 

Home  & Garden 

Sporting  Goods 

Toys 

Business  & Industral 

New  Deals  to 

Renew  Your 
Space 

Spot Your  Spring  Style 

| ®@ 

Flats With Flair 

All  Made  Up  Bold and Shiny  Cool and Casu- 

al Kicks 

The Sun-Out 
Look 

On Time and On 
Point 

Figure  104d:  eBay  using  analogous  colors  in  advertising 

The visual  chaos  caused  by conflicting  green  shades  and tints  impairs  the entire  graphic 

design  quality  in my  opinion.  This  is probably  a case  where  two  different  corporate  teams 

control  the  content  of each  screen  region  and  did  not  collaborate.  The  overall  eBay graphic 

design is very white.  Blue is the main  color  used  for action  buttons,  which  is a failsafe  choice. 

The  search  button  has  a blue  gradient,  while  the  help button  has  a  solid  blue  background. 

This  also  costs  them  more  elegance  point  deductions.  There  is no  obvious  logic  to  support 

this  inconsistency.  The  dominance  of white  in  the  page  header  background  ensures  the 

legibility  of  UI  controls.  It  also  ensures  that  there  is  no  visual  competition  with  their 

multicolor  brand  logotype. 

The Yelp page  shown  in FIGURE  104E  is an  example  of suboptimal  use  of analogous  colors. 
The  header  contains  three  shades  of red  that  are  barely  distinguishable  from  one  another. 
The  background  uses  one  shade,  while  the  search  icon  body  and  the  Log in button  use  two 
others. 

ELEGANCE 

313 

Yo? SS  oo 

Y4 Restaurants  v 

TAR Home Services ¥  fad Auto Services ¥  More  ¥ 

Best  Restaurants  in San  Jose,  CA 

FP For Businesses 

Showing  1-30 of 2927 

=>  All  Fitters 

$ 

$$ 

$$$ 

S$ss 

\  Open  Now 

&® Order  Detivery 

@ Order  Takeout 

( Make  a Reservation 

Seeerey 
shades  of red 

Background 
color for 
search  field 
region 
(Semantic) 

<  Mo’ Map 

Redo search when man i  moved 

ys  a 

(669)  275-2683 

4898  San  Felipe  Rd 

Evergreen 

6&2  Most  viewed  Italian  place  in  Evergreen 

“We  came  here  for  3  date  night  on  a  Thursday  night  with  no 
reservations 
were  seated  within  3 minutes.  SERVICE:  Our  server  was 
Cassandra..."  read  more 

and were seated  right  away.  To  our surprise we 

(3  Otters reservations 

GR  Offers  takeout  anc  delivery 

All  Results 

; 

1.  Firehouse No.1 Gastropub 
EXER ERE)  1433  reviews 

(408)  287-6969 
69  N San  Pedro  St 

™  hap deta ©2019 Googhe  Trema of bine 

t] 

, 

BRAZILIAN  STEAKHOUSE  -  GALPAO 
GAUCHO  CUPERTINO 

casual 

ww 

nue  Braz 
: 

5  visit  Wanlssitn 

porary  experience  of  ihe 
a0.  HAPPY  HOUR 
GROUP  DINING 

Figure  104e:  Yelp  using a tight  split  of color  choices 

Yelp  also  uses  a  grey  background  to  set  the  boundaries  of the  search  query  area  and  a 

green  hue  for the  primary  CTA  button  to  “Find  a Table.”  It also  uses  an  orange  fill color  for 

the rating  stars  widget,  which  is too  close  to the brand  red hue.  It looks  like  a mistake  in the 

CSS: 

Color  has  Meaning  in IxD 

Interaction  design  and  information  architecture  share  the  common  goal  of  making  the 
structure  of the page  and  information  hierarchy  visually  clear  and predictable  for the user. 

Color  can  be  applied  in  both  background  and  foreground  regions  to  achieve  these 

objectives. 

Shades  are  typically  used  for  action  buttons,  menus  and  mission-critical  widgets  to 
increase  their  visual  prominence.  Tints  are  used  as  background  fill colors  to  define  regions 
without  the  noise  created  by drawing  rectangular  boundaries  everywhere.  A collection  of 
strongly  differentiated  hues  is typically  applied  for status  indications  such  as  the ubiquitous 
traffic  light red/yellow/green  metaphor  to communicate  object  status  (an attribute). 

User  interface  style  guides  will  contain  a  palette  of  colors  and  rules  defining  their 

mapping  onto  textual  content  types,  UI controls  and screen  regions. 

A subset  of a font  specification  is shown  in FIGURE  105. 

314 

UX  MAGIC 

Hex 

Use 

#000000  _ ~— Use  black  only  for  text  and  icons  that  appear  over  BACKGROUND  color 

#394a59 

Default  text,  icons,  and  controls 

#516576 

Selected  radio  buttons,  checked  boxes,  toggle  switch  slider 

#819587 

Color  meaning: 
-  Info  Architecture 
-  IxD  Semantics 

Default  button  color,  outline  around  inactive  buttons 

Used  at  50% opacity  when  dragging  table rows 

DARK  (old: 
HEADER) 

OUTLINE 

LANE 

#ebeet2 

Used  as  the  second  darker  background  to  differentiate  columns  of cards: 

‘Swin  lanes” 

#072100 

icons  and  text  and  anything  flagged  as  urgent  or  overdue 

Link  color  including  sortabie  table headings 

SELECTED 

Selected  icons,  selected  tabs  and  wizard  steps 

Highlights  selected  text on some input controls 

Light yellow color for helper  messages 

Header  tabs and the background  color for the main  content. 

Badge  Color 

Figure  105:  Comprehensive  color  specification  for  colors  in  SAAS  solution 

Since  this  specific  stylesheet  sample  is  for  a  cloud  implementation,  the  settings  it 

contains  would  be encoded  in HTML  CSS.  The  hexadecimal  values  in the  table  are  provided 

for the  front-end  developers  to  define  the  exact  RGB  coordinates  of each  color.  Application 

developers  only  need  to  specify  the  color-style  name  in  the  first  column  in  their  front- 

end  code.  Color  values  should  never  be  directly  inserted  into  application  code.  Referencing 

a stylesheet  name  is the  only way  to  effectively  manage  fonts  and  color  because  both  will 

undergo  evolution  and fine-tuning  before  and  after  release. 

Background  Color to Support  the  IxD  Semantics 

FIGURE  106  contains  page  template  settings  for  background  color  from  the  overall  color 
specification  in the previous  figure.  The background  color  coding maps  to specific  semantic 
grid regions  in each  screen.  The  color  also  expresses  the  information  hierarchy.  The header 
uses  a dark shade  of blue. 

ELEGANCE 

315 

Sede tabs 

Contert  area 

o—_____________  Pere pv tats Datow the 

too tans 

Color  in background  - 
Page  regions  in l|Acan  have 
different  colors 

Figure  106:  Grey  tints  and  white  define  the  regions  in  many  templates 

The  toolbar  region  of every  page  sits  on  a white  background,  and the background  region 

of the  page  body  area  has  a  grey-blue  tint.  Content  panels  and  card  objects  use  a  white 

background. 

The  center  template  in FIGURE  106  above  also  shows  the use  of different  color  tints  in the 

background  to  create  the  swim  lane  columns  that  organize  the  card  widgets.  Each  column 

holds  a  different  kind  of  card.  You  have  seen  this  screen  several  times  before,  and  it  is 

presented  again  in FIGURE  107.  You  may  not  have  consciously  noticed  the  subtle  background 

color  coding  of the  swim  lanes.  This  tint  difference  is critical  for the  expression  of both  the 

conceptual  model  and the mechanics  of the screen  archetype. 

316 

UX  MAGIC 

Background  color  separates  types 
of object  cards  into  columns 

Background  color  separates  day 
boundaries  in feed 

Figure  107:  Two  tints  of grey  support  IA in different  screen  archetypes 

The same  background  color  rules  are  utilized  on  the right side  of FIGURE  107  to define  the 

daily boundary  in the social  archetype  screen  pattern.  Here,  the tint bands  run  horizontally 

instead  of vertically.  The  conceptual  model  details  of these  screens  were  discussed  in the 

archetype  section  of the Visualization  chapter,  so  they won’t  be called  out  again  here.  The 

important  characteristic  of  this  background  color  specification  is  that  it  can  elegantly 

organize  screens  that  require  closely  packed  content  without  adding  visual  noise  to  the 

screen.  Noise  would  be created  if there  were  black boundary  lines  between  each  region. 

Foreground  Color to Support  the  Conceptual  Model 

Foreground  semantic  color  coding  is shown  in FiGuRE  108.  In this  example,  the blue  shade  is 
used  to indicate  the upper  and  lower  boundaries  of an  inline  editing  form widget within  the 
data table. 

ELEGANCE 

317 

Tab  Level  1 

Link 

Action 

|  Expanded 
editable 
table  row 

Tab  Level  2 

Action 

Figure  108:  Shade  of blue  used  for  links,  actions  and  tab  highlighting 

Using  these  blue  region  boundary  lines  for  the  data  entry  panel  is necessary  because 

both  the  form  and  table  use  a white  background.  This  blue  highlight  also  makes  that  panel 

come  forward  visually from the surrounding  darker  page background.  That  same  blue  shade 

is  also  used  to  communicate  which  primary  and  secondary  UI  tab  controls  are  selected. 

It is also  used  for  the  create  (plus  symbol)  icon.  The  hypertext  blue  link  shade  is different 

because  it navigates  to  a  different  screen.  Clicking  on  the  other  blue-colored  items  means 

the  user  stays  on  the  same  page.  This  example  is typical  of medical  products,  where  care 

must  be taken  not  to  use  colors  that  can  have  a clinical  significance,  such  as  red  and  green. 

Blue,  as noted  in the section  on  color  emotion,  is as  neutral  as  you  can  get. 

Color  Coding  Data  (Attribute)  Values 

Another  important  use  of color  is to support  the data  semiotics  for attributes.  Color  coding is 
frequently  used  in UX designs  and  particularly  in the dashboard  archetype.  The  universally 
-  recognized  traffic  light  metaphor  is by far  the  most  ubiquitous  instance  of data  (attribute 
status)  color coding.  FIGURE  109  shows  three  examples  of attribute  color coding ranging from 
the simple  to the complex. 

318 

UX  MAGIC 

Simple 

This  is  a hypertext  link 

sn  @@O@ 

Complex 

g ' 

Summary 

Tumorboard 

Pathent  Health  CarePulse™ 

‘Treatment 

Diagnosis  § Survivoratip 

Not  erconied  Mot recertieg 

Net  recanted 

i] 

i} 

0 

0 

0 

2 

2 a 

Figure  109:  Examples  of semantic  color  coding  for  IxD 

The  complex  example  in FIGURE  109  displays  a sophisticated  use  of analogous  colors.  Its 

palette  went  through  many  iterations  and a lot  of user  research  validation.  In this  widget, 

the  colors  encode  the  toxicity  level  measured  in different  human  body  systems  as a result 

of chemotherapy.  The  color  saturation  darkens  as  the  severity  level  increases.  While  the 

number  in  each  cell  is  theoretically  sufficient,  the  color  coding  illuminates  the  trend  at 

a  glance.  The  color  coding  also  reduces  the  possibility  of a  high-risk  value  being  missed. 

More  than  a  hundred  toxicity-relevant  measures  can  be  derived  from a single  blood  test. 

Providing  a  quick  overview  for  this  large  data  set  is  critical.  The  contrast  level  in  these 

analogous  colors  is sufficiently  different  that  a  color-blind  doctor  can  use  this  screen  at  a 

glance.  The  number  in the  cell  is still  required  for universal  access  because  a screen  reader 

technology  could  speak it. 

The  Elegance  Litmus  Test... 

My favorite  story  regarding  a professional  litmus  test  involves  Admiral  Bobby Ray Inman", 
who  played  many  important  roles  in the  US  Navy,  government  and  industry  over  a  50-year 
career.  He  was  the  CEO  of the  Microcomputer  Electronics  Consortium  (MCC)  in the  1980s. 
MCC  was  the  American  fifth-generation  AI  computing  initiative  jointly  funded  by several 
large  US  industrial  companies.  It was  disbanded  in  2004.  MCC  is where  I had  the  honor  of 
meeting  the admiral. 

Legend  goes  that Admiral  Inman  would  interview  navy  officer  candidates  over  lunch  to 
determine  if he would  recommend  them  for career  advancement,  for  example,  promotion 

ELEGANCE 

319 

to  command a nuclear  submarine.  Lunch  always  started  with  soup.  If the  naval  officer  put 
salt  or  pepper  in  the  soup  before  tasting  it, they  failed  the  admiral’s  professional  litmus 
test.  They  could  not  be  confidently  recommended.  Clearly,  a  predisposition  to  making 
quick decisions  without a first-hand  evaluation  of the soup  (the evidence)  is not  a desirable 
leadership  character  trait—certainly  not  for commanding  any weapons  system,  or  for that 
matter,  even  leading  a small  UX team. 

What  Is the  Best  UI Color? 

Believe  it or not,  I have been  asked  that question by several  CEOs.  I have  also used  it myself to 
interview  every  species  of designer  for decades.  It is a very  reliable  professional  litmus  test. 

If you  name  a color,  any  color,  you  fail  hard.  You  shouldn’t  get  the  job.  If for  some 

reason  you  do, the  person  who  asked  the  question  and  accepted  your  answer  is going  to be 

a horrible  UX  mentor.  The  only  valid  answer  is  “there  is no  such  thing;  it depends  on  the 

requirements...”  With  regard  to  UI  graphic  design,  this  litmus  test  is not  limited  to  color 

choices.  If someone  argues  that  two-column  grids  are  always  better  than  three-column 

grids,  check  that your wallet  and  cell phone  are  still  in your  pocket  and walk  away. 

To  achieve  an  elegant  interaction  design,  you  must  apply  all  the  graphic  elements 

at  your  disposal  with  restraint  and  skill.  Their  application  should  be  based  on  context, 

requirements  and  target  user  personas  as  well  as  the  software  domain  and  business  model 

for each  project. 

You  can’t  begin  a  successful  design  project  with  the  baggage  of  personal  artistic 

preferences  or  style  biases.  Also,  you  should  never  begin  with  preconceived  notions  based 
on  what  worked  well  in  prior  projects.  Doing  either  is the  equivalent  of the  naval  officer 
candidate  who  neglected  to taste  the soup,  not  professional  design  maturity. 

And...  to  close  with  a  reference  to  the  motorcycle  analogy  at  the  beginning  of  this 
_  chapter,  it is highly unlikely you will  survive  to become  an  “old  designer”  if you behave  like 
an  artist  and neglect  to prioritize  form  and  function  over  style. 

Elegance Assignment 
Now that you  have applied the conceptual  and  mechanical  elements  of Semantic  IxD to your MatchDog  project 
it is time  to finalize  it through  careful  attention  at the  pixel level  regarding  layout,  color  and  font  usage.  Every 
UX design,  once  it stabilizes,  should  go through  this polishing  process.  The timing for this step typically occurs 
towards  the  end  of the  execution  phase  within  the  product  development  lifecycle.  In  this  exercise  you will 
apply the  UX graphic design  principles you  have just learned  in this chapter on  a screen  by screen  basis  as you 
bring your  UX prototype  up to the  high fidelity  level. 
Complete  instructions  are  on  the  IDF  MatchDog  project website”. 

320 

UX  MAGIC 

References 

i 

Kurosu,  M.,  & Kashimura,  K.  (1995)  Apparent  usability  vs.  inherent  usability:  Experimental 
analysis  on  the  determinants  of the  apparent  usability.  Conference  Companion  on  Human 
Factors  in Computing  Systems,  292-293. 

Sonderegger,  A.  &  Sauer,  J. (2010)  The  influence  of design  aesthetics  in  usability  testing: 
Effects  on  user  performance  and perceived  usability.  Applied  Ergonomics,  41(3),  403-410. 

Sauer,  J. &  Sonderegger,  A.  (2011)  The  Influence  of Product  Aesthetics  and  User  State  in 
Usability  Testing.  Behaviour  & Information  Technology,  30(6),  787-796. 

encyclopedia 

IDF 
literature/topics/gestalt-principles 

(2019) 

Gestalt 

Principles. 

https://www.interaction-design.org/ 

W3C G18  (2019)  Techniques for WCAG  2.0  -  Ensuring  that a contrast  ratio  of at least  5.5:1  exists 

between  text and  background.  https://www.w3.org/TR/WCAG20-TECHS/G18.htm1] 

Accessible  Web  (2019)  Minimum  font  size.  https://accessibleweb.com/wcag_2  0 

developers/minimum-font-size/ 

Fiori  Design  Guidelines  (2019)  SAP  72  typeface,  https://experience.sap.com/fiori-design- 

web/typography/ 

Williams,  R. (2015)  The Non-Designer's  Design  Book.  Page 175. 

Johnson,  J. (2014)  Design  with  the Mind  in Mind.  2nd  Ed.  Page 40. 

Wikipedia  (2019).  Minimalism.  https://en.m.wikipedia.org/wiki/Minimalism#Less_i 

more _ (architecture) 

11 

Wikipedia  (2019).  Bobby Ray Inman.  https://en.wikipedia.org/wiki/Bobby  Ray_  Inman 

12 

Rosenberg,  D.  (2019)  MatchDog  Build  Your  Portfolio  Project:  Elegance,  Interaction  Design 
Foundation: 
https://www.interaction-design.org/literature/article/matchdog-build- 

your-portfolio-project-elegance 

Myth 

In  prior  chapters,  I illuminated  two  myths  that  permeate  the  UX  profession  and  need 
dispelling.  Hopefully,  by now,  you  are  aligned  with  this  viewpoint.  If you weren’t,  this book 
would  probably have been  tossed  in the trash  can  (analog or digital)  already.  You  wouldn’t  be 
reading this penultimate  chapter. 

To refresh  your  memory,  the previously  dispelled  myths  were: 

Intuitive  creativity  and  argument  alone  are  sufficient  for systems-level  design work 

(Theory  chapter). 

Design  Darwinism  is  a  rational  approach  for  achieving  peak  usability  (Practice 

chapter). 

To be totally clear,  both  statements  above  are  FALSE. 

But  there  is  more!  There  is  a  really  big  myth  that  many  UX  leaders  routinely  hide 

behind  in  the  corporate  boardroom.  This  third  myth  is the  effectiveness  of corporate  (or 

platform)  UI  style  guides.  Their  goal  is  well-intentioned,  but  execution  usually  falls  far 

short  of meeting  the  need  they were  created  to fulfill.  This  is due  to their  consistent  lack of 

an  underlying  conceptual  model  foundation. 

(Not) Worthy  of Criticism 

Style is atouchy subject when receiving criticism of your  work. Giving thoughtful constructive 
criticism  is hard and must  be done  respectfully.  Receiving  it should  be considered a privilege. 
Simply  by titling  the  UI  style  guide  chapter  “Myth,”  I have  identified  my  politics  upfront. 
How  these  UI guides  interact  with  the  design pedagogy  of UX Magic  is  a complex  question.  I 
take  answering  it quite  seriously  because  the  future  credibility  of our  entire  profession  is at 
stake  here. 

An  early  highlight  of my  career  was  working  at  Ashton-Tate,  one  of the  first  big  PC 
software  companies.  It is famous  for  dBASE,  the  first  personal  computer  database  for  the 
IBM  PC, which  was  launched  in 1981.  Perhaps  your  parents  are  familiar  with  dBASE. 

322 

UX  MAGIC 

Ashton-Tate  in its day was  a powerful  and successful  company  on  par with  Microsoft.  It 
had  enough  money  to fly its entire  R&D  team  from  all over  the  country  to a lovely  resort  in 
California  for a private week-long  conference.  Luminaries  in the field  such  as AI pioneer and 
MIT  professor  Marvin  Minsky  and Alan  Kay,  an  innovator  in graphical  windowing  systems, 
were  invited  speakers. 

At  Ashton-Tate,  I had  designed  a  product  named  Applause  that  had  just  entered  the 
market  and  was  receiving  good  press  reviews.  It  was  the  first  DOS  product  with  direct 
manipulation  for  business  graphics.  Consider  it a  precursor  to  PowerPoint,  which  copied 
most  of its  conceptual  model  without  modification.  The  mouse  was  so  new  to  PCs  at  that 
time  that  many  distributors  bundled  one  with  the  Applause  software  box  on  their  store 

shelves. 

During his talk, Alan  disparaged  MS-DOS  applications  as  compared  to those  of the newly 

emerging  GUI  style  which  emanated  from  the  XEROX  PARC  laboratory  and  was  beginning 

to  reach  mainstream  commercialization  with  the  introduction  of  the  first  Macintosh 

computer. 

In the  Q&A  period  following  his  talk,  I asked  Alan  if he had  tried  Applause.  I received  a 

painfully  short  “Yes”  as  the answer.  At the risk of embarrassment  in front  of the entire  R&D 

organization,  I pushed  harder  and  asked  him  to  be  more  specific.  His  response  has  stuck 

with  me  forever.  Alan  said,  “It is worthy  of criticism,”  and  then  moved  on  to  take  the  next 

question  from  the  audience. 

It was  a  high  compliment  from  a  seminal  innovator,  and  it still  makes  me  feel  proud 

when  I think  of that  moment.  The  Applause  UX  had  its  issues,  many  corrected  in  the  2.0 

version,  but the key point was  it had  conceptual  validity. 

In the following  section,  I dissect  the  role  industry  UI  style guides  play in supporting  or 
interfering with  competent  IxD.  My most  general criticism  is that all of them  are  inadequate. 
Some  are  totally  lacking  in  conceptual  semantics,  a  topic  with  which  you  are  now  quite 
familiar  via  UX  Magic.  Others  make  inroads  in this  direction  but  do  so  only  in niche  areas 
without  establishing  an  overall  framework  for  semantic  consistency  and  structure.  In 
particular,  when  these  guides  list  all  their  controls,  widgets  and  icons  alphabetically,  that 
immediately  indicates  a  total  lack  of any  conceptual  model,  and  design  pattern  semantic 
guidance  will be nonexistent. 

Numerous  software  platform vendors  provide UI style guides. They do so to support their 
own  business  objectives.  These  vendors  are  motivated  by good user-centric  intentions,  but 
also  by the corporate  desire  to seek  commercial  dominance.  Sadly,  their  effectiveness  from 
a  usability  perspective  is limited.  It certainly  has  not  reached  full  potential.  Many  guides 

MYTH 

323 

restrain  themselves  to  being  purely  visual  in  nature,  at  best  offering  a  coherent  stylized 
version  of  the  standard  GUI  components  discussed  in  chapter  5.  Often  young  designers 
believe  that  if you  just  follow  the  platform  style  guide,  a  usable  product  will  result.  This 
is  the  fundamental  misunderstanding  of the  style  guide  effectiveness  myth  that  merits 
dispelling. 

My critique  is not  meant  as  an  insult  to style guide authors.  It is intended  constructively. 
I offer  that,  like  Applause,  these  documents  are  “worthy  of criticism.”  If they were  not,  I 
would  have  left  this  chapter  out.  It is important  for  commercial  and  professional  reasons 
that  designers  understand  these  documents.  It is even  more  important  that  UX  designers 
make  their  own  conscious  assessment  regarding  the  degree  of style guide  compliance  their 
products  will  (or will not) adhere  to. 

The  Tower  of Babel 

The  biblical  story  of the  Tower  of Babel,  Genesis  11:1-9,  attempts  to  explain  why so  many 

different  languages  are  spoken  on  Earth.  In UX, we  have  our  own  mini  Tower  of Babel  in our 

professional  vocabulary which  has been bent out of shape by decades  of imprecise  usage.  One 

of the  most  problematic  instances  is the  combination  of the  two  words  “design  language.” 

Therefore,  a  brief  definition  (as required  by Voltaire)  is provided  for  precision  and  clarity. 

Even  if you  don’t  agree  with  my definition,  you  will  at least  understand  what  I mean  when  I 

combine  these  words  throughout  this  chapter. 

First  up is the  use  of the word  “language.”  Both  textbooks  and  corporate  UI style guides 
may  refer  to  design  patterns  as  being  part  of an  “experience  language.”  As  explained  in 
layer  2 of the  UX  Magic  Framework,  a  “design  language”  visualizes  the  IxD  semantics  of 
object-action  pairs  through  UX  archetype  screen  patterns  and  how  they  interoperate. 
Unfortunately,  some  industry  guides  use  the  same  terminology  of  “language”  to  refer  to 
branding  and  stylistic  elements  only. 

To  have  a precise  discussion  of UI  style guide  content  as  well  as  how  and when  to  apply 
it, we  first  need  a  clear  distinction  between  guidance  related  to  interaction  and  guidance 
related  to graphic  style as  discussed  in the previous  Elegance  chapter. 

Within  this  book,  a  separation  of concerns  regarding  the  use  of the  term  “language” 

requires  a modifier  as  follows: 

Design  Language  =  Interaction  (integrated  grammar,  IxD  patterns  & flow) 

- 

Visual  Language  =  Style (color,  fonts,  icons,  theming  and branding) 

324 

UX  MAGIC 

However,  interaction  and style do overlap  somewhat  as  shown  in FIGURE  110. 

In a GUI  IxD  grammar  expression  depends  on  visual  form 

IxD  Language 

Visual 
Language 

Visual  design  creates  affordances  that  imply  behavior 

Figure  110:  Overlap  of interaction  and  style  constructs 

In  UX  design,  the  visualization  of  the  grammar  is  expressed  through  components, 

widgets  and  archetypes.  Presentation  of these  design  patterns  utilizes  shape,  color,  fonts 

and  icons.  Both  interaction  and  style  influence  grid  design.  At  the  same  time,  a  visual 

language  exists  to  create  recognizable  affordances  on  screen.  Recognition  relies  on  the 

user’s  mental  model,  derived  from  their  prior  engagement  with  digital  artifacts.  UI  visual 

languages  therefore  inherently  imply  some  behavior.  This  tension  between  interaction 

specification  and graphic  style has existed  since  the dawn  of the GUL.  It has led to ambiguous 

terminology  such  as  “look & feel,”  which  tries  to  bundle  these  two  aspects  together  into  a 

single  concept  which  they are  not.  Fortunately,  this  legacy terminology  is fading from  view. 

Next  comes  the  definition  of the word  “style”  when  used  in a UX  context.  The  technical 

term  for  a  collection  of  graphic  UI  element  values  is  a  “theme.”  FIGURES  111A  and  111B 
illustrate  pages  rendered  in two  different  themes.  Themes  add a distinct  personality  to the 
experience,  but that  is the limit  of what  they offer. 

MYTH 

A016 

is  = 

a 
\*|  =|...  -  ae 
2 tah Weise grany the taut pect te Be Creme  fon 
Corrtw Fatale Neiay Fy doe to we ort 
Tech  any te oF apetuns  PUD” 
= 
. 

i= 

| a 

—Eee 

—  SS 

amor  so  —— 

‘a 
4 
| 

wn 
- 

. 

9  arene 

_" — 

. 

RECENT Woes 
lies  Guetta  ve 

C8  ee  me  - 

ES 

' 

a  a  ee 
mewn 
fasten 
ow  ee 
Sotiemional 
ps 
ettinnain 
es 
rasan 
aceon we ee: 

dene 
siti 
oaioe 
-" 

apeteute 

4 
g 

2 

FEED 

Oe 

Meee  Fen  pete he  ho  SM  Ne  oe 
eyo 

“ 

ep  haniaggs 
E cat gee the ts! ee  ce  Me  ee 
eeees © nee D tenet yee 
eons  Fert Pam 
hae 

- 

mentques 

nme  CS 

P  nsesnn  sented 

ete  Ce  On  ones be ot ctncentiten  guint  Chat natn Repiernmed trom aC 
pomguanintons 
= 
3 

(tome 

Canmeete 

: 

: 
; 
; 

a9  a 

t  ee  ee 

Pt  er ewnes ae 

viewer 

oe 

— 
a 

od 

My WORKNET 
ue 
wee 

a 

34 Wow  Pay oe nasal  eta  ee  Re) 

. 

Thee 

= 
€ 

ee 
we 

as 

a= 
pom 

— 

apenaateette 
= 
~ 

_ 

L] a 

-) 

savehata Pecsine to Prenat 
wrens 

: 
: 

Fv 
3 

ae 

PRE  Re 

e 

all 
®*is 

e 

ve  Cah tan Cte 

awe 

a 

- 

& 

2 
hal 
ag 

é 
> 

Dod Wiete gang Me  tee otic? te Bs  Fires ecm Diewtew wf  tawelheys titi Es  Gown 
FL 

wpaaeret 

Teck. 

eee 

an 

oy 

ee  eet Le 

— 

cn 

Ha ®®w: 

oO} rs 

' 

Figure  111b:  Prior  generation  of SAP  theming  capability 

Often  the purpose  of a visual  theme  is to  enforce  and  communicate  corporate  branding. 
A theme  can  define  the market  boundaries  of a product  or  an  entire  solution  suite  purely  in 
support  of corporate  branding  goals. As  FIGURE  111B  shows,  the  expression  of the  SAP  brand 
(left)  is sharp  and modern  with  its angular  layout  and  strongly  contrasting  yellow and black 
brand  colors.  The  right side  of FIGURE  111B  illustrates  an  alternative  theme  for a sustainable 
(green)  agrobusiness  to  express  a different  personality.  Technically,  the  only  difference  is 
the  stylesheet  values  for  the  same  set  of components.  A style  theme  is conceptual  model 

326 

UX  MAGIC 

agnostic.  It does  not change the IxD grammar  in any way.  The style variations  shown  in both 
figures  above  are  identical  with  regard  to their  interaction  design  and functional  scope. 

Aesthetics 
Style is  a means  to express  an  aesthetic  point of view’.  That  expression  reflects  the goals of 
the  owner  (sender).  However,  it will  be  interpreted  through  the  cultural  lens  of the  viewer 
(receiver)  including  their  prior  experience  with  digital  artifacts.  From  a  communications 
perspective,  there  are  different  dimensions  that  influence  how  the  sender  and  the  receiver 
perceive  the brand/style  message. 

These  communications  perspective  differences  are  influenced  by the following: 

For the Owner/Sender  (typically  a company,  government  or nonprofit) 

- 

- 

- 

Organization  culture 

Organization  values 

Business  goals 

For the Viewer/Receiver  (purchaser  and  end  user) 

- 

- 

- 

Emotion 

Connection 

Context 

Because  of the  potential  differences  in  cultural  perspective,  the  “style”  message  may 

or  may  not  come  across  as  intended.  Therefore,  caution  is recommended  particularly  with 
aggressive  expression  of corporate  branding  and  style  elements  within  GUI  designs.  Best 
practice  includes  style/theme  validation  in  each  global  target  market  to  ensure  that  it 
actually  communicates  the desired  corporate  values  in a culturally  effective  fashion. 

Industry  UI Style Guides 

The  software  industry  ecosystem  includes  many  competing  corporate  UI style guides.  They 
all contain  a blend  of interaction  advice  and  graphic  style  specifications.  Depending  on  the 
corporation’s  platform business  goals,  a theming  capability  may or may not be provided. 

UI  style  guides  are  published  for  device-specific  operating  systems,  general  operating 
systems,  cross-platform  toolkits  and  enterprise  application  suites.  Often  these  competing 
style  guides  must  interoperate  for  economic  and  usability  reasons.  For  example,  the 

d 

MYTH 

a 
327 

enterprise  suite  style  guide  of  vendors  such  as  SAP  and  Oracle,  while  branded,  include 
guidance  on  adaptation  for  iPhone  and  Android.  They  do  this  in  order  to  balance  the 
objectives  of solution  suite  consistency  and  branding  with  maximizing  ease  of learning  on 
these  two  dominant  mobile  platforms.  The  result  is a hybrid  of two  style  guides  leveraging 
OS behaviors  and standard  components  when  appropriate  and  ignoring  them  when  they are 
incompatible  with  a business  or usability  goal. 

Some  frequently  referenced  UI style guides  in use  today are  listed  below.  Search  the web 

to find the latest  versions  as  they are  updated  continuously. 

Operating  systems 

- 

- 

- 

OSX,  iOS  & Watch  (Apple) 

Android  (Google) 

Windows  (Microsoft) 

Web 

- 

- 

- 

Material  (Google) 

React  (Facebook) 

Bootstrap  (Twitter) 

Application  Suites 

- 

- 

- 

- 

Lightning  (Salesforce.com) 

Alta  (Oracle) 

Fiori  (SAP) 

Carbon  (IBM) 

Open  Source 

- 

- 

Java UI (Oracle) 

Eclipse  IDE  (for Java coding tools) 

Moreover,  for  mobile  development,  cross-platform  coding  tools  are  available  such  as 
ReactNative  (Facebook)  and  Flutter  (Google)  to  facilitate  a write-once  approach  for iOS  and 
Android  apps.  These  tools  use  a  mostly  common  source  code  line  to  reduce  development 
costs  when  compared  to  coding  two  separate  native  apps.  In addition,  for mobile  UI  design 
there  are  also  open-source  hybrid toolkits  such  as  Ionic/Codova  that use  an  HTML  core  with 
a wrapper  architecture  to  simulate  a  mobile  UI.  The  wrapper  technology  in  these  hybrid 

328 

UX  MAGIC 

toolkits  provides  hardware  access  to  the  phone  dialer,  camera  and  other  sensors  from 
within  the  HTML  code.  While  not  generating  a  true  native  app,  the  hybrid  HTML  mobile 
approach  may  offer  sufficient  interactivity  for some  use  cases  at  a lower  development  cost 
threshold  than  the cross-platform  tools  that  compile  to a native  executable  format. 

All  of  these  cross-platform  mobile  toolkits  have  limitations  in  their  ability  to 
concurrently  comply  with  multiple  style  guides.  This  may  or  may  not  matter  to  your 

business  requirements. 

Assistance  is Provided 

Mastering  the  fine  details  of these  competing  UI  style  guides  can  seem  overwhelming  at 

first.  Fortunately,  almost  all of them  are  supported  by code  libraries,  development  tools  and 

templates  for designers.  The only effective  way for the platform vendor  to ensure  compliance 

is to  embody  their  style  guide  in code  and  provide  preassembled  templates  for the  popular 

UX  design  tools.  FIGURE  112,  for  example,  shows  the  Salesforce.com  Lightning  template  for 

use  inside  the  Sketch™  UX design  tool. 

: 

f  | 

eet  Tas 

he 

he 

ah 

nee 

~~ 

—  —  ote 

— 

oe 
we  Ct  eet 

“pee 

Figure  112:  Lightning  guideline  template  for Sketch 

In  summary,  a  UX  style  guide  consists  of  a  combination  of  principles,  patterns  and 
graphic  style settings  that  strive  for coherence  and consistency  within  a software  platform 
or  across  an  enterprise  solution  suite. 

| 
Nn re en tt er ee ee eee 

MYTH 

329 

Extending  corporate  branding  from  print  media  directly  into  a  GUI  is not  a  new  idea; 
it has  existed  since  the  mid-1980s.  It was  first  documented  in a book  chapter  I wrote  for  a 
volume  edited  by Jakob  Nielsen  entitled  Coordinating  User Interfaces for Consistency?. 

Style Guide  Compliance  Strategy 

From a financial  perspective,  the platform  owner  (aka style guide publisher)  has a significant 
vested  interest  in mass  adoption  because  the more  applications,  tools  and  services  provided 
on  their  platform  the  harder  it is for  a competitor  to  displace  them.  And...  there  are  many 
ways  to monetize  a software  platform,  including  charging  a percentage  of application  sales 
revenue  for distribution  through  an  app  store.  All UI style guides  are  economically  relevant. 

The  decision  to  adhere  to  or  ignore  a UI  style  guide  is rarely  a binary  yes/no  decision. 

It  is more  likely  to  be  decided  somewhere  on  the  continuum  between  the  extremes.  This 

is  because  all  the  style  guides,  whether  for  an  operating  system  or  an  application  suite, 

are  incomplete  (and  often  ambiguous)  with  regard  to  many  domain-specific  details.  For 

example,  an  OS  guide  will  be  very  general  in  nature  and  not  contain  patterns  specific  to 

medical  applications.  Therefore,  designers  will  always  have  to  extend  platform  UI  style 

guides  or  invent  new  proprietary  ones  to deliver  an  optimal  experience  for their  customers. 

When  considering  style  guide  compliance  decisions,  you  must  account  for  three  UX 

strategy  dimensions.  These  are: 

1.  Technical  impact  on  usability  and  product  safety; 

2.  Economic  impact  of ignoring  a platform  style guide  or  creating your  own;  and 

3.  Conceptual  model  reinforcement  (grammar-to-design-pattern  mapping). 

Each  of these  topics  is addressed  in detail  in the following  sections. 

Technical  Impact 

The optimal UX strategy decision  for any company will depend on both the software  industry 
sector  it competes  in as  well  as  the platforms  on  which  its products  are  delivered. 

Generally,  for  SAAS  applications  constructed  with  HTML  UIs,  most  companies  create 
their  own  branded  style.  They  are  likely  to  implement  their  style  using  a JavaScript/CCS3 
toolkit  such  as  React,  Bootstrap  or Material,  all of which  allow  theming.  These  toolkits  also 
allow  for UI  control  extension  and  customization;  however,  that  requires  additional  coding 
skills.  Most  application  companies  will extend  these  toolkits  with  domain-specific  controls 

330 

UX  MAGIC 

and widgets.  Application  vendors  will  need  to provide  code  extensions  and  templates  at the 
archetype  pattern  level,  so  this  is where  most  of their  engineering  effort  will be placed. 

Furthermore,  some  visual  languages  such  as  Material  (from  Google)  have  a  broad 
technical  scope  ranging  from  web  applications,  to  smart  phones,  television  and  automotive 
displays.  Material  is used  as  the baseline  visual  language  for the Android  operating  system. 
Desktop  applications  for  Windows  and  Macintosh  typically  follow  the  OS  platform  UI 
guidance  regarding  both  style  and  interaction.  However,  it  is  possible  and  sometimes 
desirable  from  a business  perspective  to  create  a  proprietary  style  on  the  desktop.  It may 
also  be  necessary  to  create  extensions  and  allow  customer  rebranding  for  business-to- 

business  and business-consumer  services. 

Guideline  adherence  decisions  for  a  product  or  service  provider  will  depend  on  the 

following  factors: 

Sales  potential 

Safety 

Industry  regulations 

Brand  strength 

User  population  size 

- 

- 

TABLE  34  summarizes  the  adherence  strategy  taken  by four  representative  companies  in 

different  software  industry  sectors.  For example,  consistency  in medical  UX is an  important 

human  factors  parameter  in  minimizing  medical  errors.  This  priority  can  lead  to  valid 
reasons  for ignoring  a platform  style guide  recommendation.  On the other  hand,  a company 
with  the  brand  recognition  of Facebook  can  decide  that  cross-device  consistency  is more 
important  to their  business  model  and  ignore  platform  UI guides  with  no  risk. 

Adherence  Decision 

Domain 

Example 

Risk 

Components  & Widgets 

Varian  Medical  Systtems 

High -  Safety 

“Note:  Component  rebranding  does  not change the control  form  and  behavior 

Table  34:  Industry  guideline  adherence  examples  by domain 

Designing  for  mobile  applications  is where  industry  style  guide  adherence  decisions 
become  complex  and  often  emotional.  The  emotional  element  can  be removed  and  replaced 

MYTH 

331 

by a business  analysis  focused  on  market  share  implications  and  regulatory  risk.  In the end, 
where  to  position  on  the  mobile  guideline  compliance  continuum  shown  in FIGURE  113  is a 
policy decision,  not  a religious  one. 

Partial 

Figure  113:  Compliance  strategy  decisions  will  vary  with  company  and  industry 

Most  products  and  services  will  generally  fall  somewhere  in the middle  between  totally 
ignoring  the mobile  platform  guide  and  strictly  adhering  to it. The  prime  examples  for 99% 
compliance  will be found  in the native  applications  that  ship on  the device  from  the factory. 
TABLE  35  summarizes  the  mobile  compliance  strategy  decisions  made  by three  different 
vendors,  two  in social  media  and  one  in the medical  domain. 

Vendor 

LinkedIn 

Domain 

Example 

Separate  apps  with  some visual  similarity, 
different  control  types,  layout  and  IA 

Optimize  for  transfer  of training  from  other  high 
frequency  apps  that  are  native  to the  platform 

Varian  Medical 
Systems 

Components  and  common  widget  consistency 
with  mobile  platform.  Enforce  company 
medical  archetypes  and  IA from  Desktop  EMR. 

Follow  mobile  guide for ease  of learning. 
Archetypes  and  IA must  be consistent  across 
mobile  for safety  and  shared  device  use  in clinic. 

Facebook* 

Identical  on  every  platform 
Corporate  Brand  Overrides 

Users  are  many  platforms  every  day, our  brand 
is more  important  and  will  not  be effected. 

*Note:  Facebook  built  ReactNative  toolkit  to “write  once”  for many  mobile  app  platform 

Table  35:  Different  guideline  adherence  decisions  across  vendors  and  industries 

FIGURES  114A  through  114C¢  illustrate  some  of the details  regarding  iPhone  versus  Android 
platform  guide  adherence  for  the  vendors  listed  in  TABLE  32.  While  these  decisions  might 
change  in future  versions,  they illustrate  the variety  of options  available. 

FIGURE  114A  shows  how  LinkedIn  has  chosen  to  adhere  to  both  the  Android  and  iOS 
platforms’  style  guides  most  of  the  time.  Five  separate  dimensions  are  called  out  for 
comparison.  These  five  are  the  subset  that  immediately  stand  out  to  me.  However,  for  a 
comprehensive  analysis,  you  would  need  to  do  your  own  line-by-line  comparison  of each 
screen  to both  the Android  and  iOS  style guides.  To  assess  design  policy  decisions,  we  don’t 
need  to go that  deep. 

332 

UX  MAGIC 

? 
Silviu  Stahie 

i 

i 

H 

Po  ee 
Bucharest,  Romania  +  127  && 

i  consider  myself  to  be  a  writer  more  than 

anything  else.  | arn  interested  in  technology 

Daniel  Rosenberg 
UX Professor,  Design  Consultant,  former  Global 
UX  Executive 
San  Jose  State  University  «  Tufts  University 
San  Jose,  California  +  500+  Ja 

Daniel  Rosenberg  is  an  adjunct  professor  specializing 
in  interaction  design  (iXD)  at  San  Jose  State  Univ.  He 
is a former  global  UX  executive  with  a  35+  year  indu_.. 

eo 

0 

See all connections 

Who's  viewed  your 

profile 

Views 

of  your 

share 

Strengthen  your  profile 

x 

Showcase  what  you  know, add  su 
skills  to your profile 

Your  Dashboard 

f 

' 

290 

Who  viewed 

1 5,824 

t  ALL-STAR 
ote 

@ Career  advice  hub 

Partapete  in  the  career  advice  platform 

gg 

Give  back  and  help  those  who  can  bene 

from  your  expenence 

Figure  114a:  Linkedin  decision  to create  two  platform-specific  app  variations 

An analysis  of the Android-versus-iOS  differences  in FIGURE  114A  includes: 

1.  Search  box visual  treatment: 

- 

- 

Located  at the top in both  designs  per standard. 

Different  style and  colors  per platform. 

2.  Tab bar location  at top on  Android  and per style guide  at bottom  on  iOS. 

3.  Tab/toolbar  content  are  not  identical. 

4.  Settings  icon  location: 

- 

- 

Android:  In the content  region. 

10S:  Combined  with  the search  control  in the header  region. 

5.  Tracking metrics  presentation  difference  in: 

- 

- 

- 

Style. 

Content. 

Information  architecture. 

MYTH 

333 

These  differences  indicate  a business  decision  on  the  part  of LinkedIn  to  optimize  the 
experience  for  each  mobile  platform.  Underlying  it must  be  the  assumption  that  the  vast 
majority  of users  will have  only one  type of phone  at a time. 

For  the  medical  product  example,  a different  set  of guideline  adherence  decisions  were 
made.  The  prime  consideration  for  medical  products  is patient  safety.  Inconsistencies  in 

clinical  screens  are  often  the source  of medical  errors.  In the clinical  treatment  use  case,  the 

mobile  UX  is often  on  a  shared  device  (phone  or  tablet)  that  remains  inside  the  treatment 

facility.  Placing  medical  apps  containing  patient  information  on  a  practitioner’s  personal 

mobile  device  is discouraged  in  many  clinical  staff  roles  because  of the  potential  privacy 

risks. 

FIGURE  114B  Shows a screen  for  a cancer  treatment  appointment.  While  this  is a simple 

use  case,  even  the  appointment  screen  contains  protected  patient  information.  Screens 

in the  patient  chart  section  of this  phone  application  contain  even  more  types  of HIPAA- 

protected  information. 

ae 

9  Bd  968  B12-41 Ps 

<€  ex  Create  Appointme... 

Server Time: 28 Fets 2019 0211  amist  @ 

February 

27 

2019  ~~ GB 

i 

iPhone 

a 

Saree 

Cancel 

) 

} 

Android 

Figure  114b:  Medical  adherence  strategy  at  the  component  and  widget  level 
As  can  be  seen  in  FIGURE  1148,  the  screen  layout  is identical  between  Android  and  iOS, 
while  device  native  controls  are  utilized  for  the  date  picker.  The  information  architecture 
must  be the  same  on  all mobile  platforms  for safety  and  usability.  Using  the  device  native 
picker  widgets  (e.g.,  date  selection)  offers  better  usability  and  performance  than a generic 

334 

UX  MAGIC 

picker  experience  that  no  user  would  initially  be  familiar  with.  These  high-frequency 
widgets  received  heavy usability  testing  and  refinement  from  their  providers. 

The  differences  between  mobile  devices  in  this  medical  example  are  summarized  as 

follows: 

1. 

Basic  screens  are  identical  in IA, layout  and  style. 

2.  Local  controls  are  used  when  appropriate  per platform  guide. 

3.  Platform-specific  widgets  such  as  date  pickers,  menus  and  camera  screens  adhere 

to the specific  phone  style guide 

Facebook’s  mobile  applications  for Android  and  iOS  are  shown  below  in  FIGURE  114c.  As 

this  illustration  demonstrates,  there  is virtually  no  difference. 

Android 

Figure  114c:  Facebook's  almost  identical  implementation  across  mobile  platforms 

Facebook  has  clearly made  both  a brand  policy and  economic  decision  to be as  identical 
on  all platforms  as  possible.  When  a company  has  a very  powerful  brand  and a large install 
base,  it has  the  option  of making a decision  like  this  without  any  economic  risk.  Moreover, 
since  this  social  application  is in the  consumer  sector,  there  are  no  safety risks  to manage, 
as  was  the  case  in  the  prior  medical  example.  A  small  vendor,  or  even  a  large  software 
vendor  coming  late  to market  with  a mobile  application,  may not  have  the same  leverage  to 
successfully  execute  a “one  size fits all”  style strategy  across  mobile  platforms. 

MYTH 

535 

Economic  Implications 

The  previous  example  illustrated  Facebook’s  decision  to  have  a  common  design  across 
mobile  platforms,  favoring  consistency  with  their  web  service  experience  and  across  their 
mobile  apps  regardless  of platform. 

When  product  delivery  takes  place through  an  app  store,  the  corporate  platform  owner 
may have a policy  that  limits  access  to  independent  software  vendors  if the  degree  of non- 
adherence  to their  style guide  is excessive.  Apple,  for example,  has  a formal  review  process 
for  accepting  an  app  for  sale  into  its  store.  One  of their  acceptance  measures  is style  guide 

adherence. 

However,  mobile  device  platforms  are  not  the  only  marketplace  that  involves  this 

economic  risk.  The  major  enterprise  solution  vendor  ecosystems  also  contain  online  stores 

for the distribution  of add-on  functionality  to their  suites. 

FIGURE  115  Shows  an  example  from  the  Salesforce  AppExchange  where a specific  add-on 

product  advertises  concurrent  support  for the newest  UI  guideline  (Lightning)  and  also  the 

prior-generation  UI  guideline. 

Apr  change 
fe 

Somtwes  ae 

Search 

appicrenge 

Log Ir  ee 

Home  « Secomemented  fr  You 

couteorn ty Tye 

roduact 

Collect 

Ind  at -y  Comecnors 

ie  Onan 

NEW  HERE? 
Appbacharge  os the tant and easy 
ae 

pewtnts nah 

FEATURED  SOLUTIONS 
ee  pe 
Deliver fr  Gams 

— 
= 

ee  TASKRAYES. 

someting for every  Danes 

sownome> 

TOP  CATEGORIES 

:  fio >]  %  Finance 

anne  we 

| 

eee 

zx  Distribution 

SF | 
Watch the video to learn more. 
then see tips for geting stertes 

PICKS  FOR  YOU 

; 

Figure  115:  App claiming  compliance  with  two  UI  style  guide  generations 
What  this  example  illustrates  is that  the  economic  significance  of UI  guide  adherence 
is impacted  by the purchasing  preferences  of the end  customer.  The AppExchange  contains 
many  B2B  extensions  to  the  Salesforce  platform.  A business  or  IT  decision  maker  may  be 

336 

UX  MAGIC 

influenced  to  choose  between  competitive  add-on  offerings  based  on  UX  consistency  in 
addition  to features  set. 

Conceptual  Model  Reinforcement 
The  optimal  degree  of adherence  to a platform  style guide,  as  noted  in the previous  sections, 
has many business  dimensions  to it. This section  is focused  solely on the usability dimension. 

Industry  UI  guides  can  be  leveraged  to  reinforce  your  IxD  conceptual  model,  design 
pattern  selections  and UX flow, but only if you have  a coherent  conceptual  model  in advance 
to apply them  against.  In some  cases,  following  the style guide can  disrupt  the integrity  ofa 
conceptual  model  design  and  reduce  usability. 

You  can’t  derive  a  CM  from  an  industry  style  guide  by itself.  Currently,  they  are  all 

semantically  insufficient.  With  only  a  few  rare  and  local  examples,  each  guide  lacks  both 

IxD  semantics  and  the  guidance  to  map  it’s  content  to  patterns  and  flows.  They tend  to  be 

very general  and overlook  many  important  and recurring  use  cases.  On the other  hand,  to be 

fair, they cannot  anticipate  all the possible  ways  in which  their  platform  style guide will  be 

applied  in different  software  domains. 

None  of the  publicly  available  UI  style  guides  span  the  full  range  of pattern  levels  from 

components  through  design  language  that  is  required  to  comprehensively  specify  the 

visualization  layer for  a complex product  or  service. 

As  shown  in  FIGURE  116,  enterprise  solution  vendors  such  as  SAP  and  Oracle  focus  on 

domain-specific  patterns  at the higher levels.  Operating  systems  vendors  such  as Apple and 

Microsoft  attempt  to comprehensively  define  the lower  component  levels.  For example,  they 
offer  standard  widgets  for common  activities  such  as  saving a file  or  printing  a document. 
These  reusable  OS  widgets  do  help  promote  platform  UI  consistency.  There  was  a  time 
when  MS-DOS  application  vendors  had  to  code  their  own  print  dialogs  for  every  printing 
device  on  the  market.  This  was  both  painfully  expensive  and  confusing  to  users  due  to the 
unmanageable  inconsistencies  across  application  vendors  writing  their  own  device  driver 
code. 

OS  providers  desire  to  serve  the  broadest  possible  range  of industry  software  sectors, 
so  their  guidance  targets  a  generic  level  of  component  detail,  information  architecture, 
nomenclature  and basic  navigation  mechanics. 

MYTH 

337 

Framework  layers 

Pattern  levels 

esas 

Sse  tg  guag  pa 

4 

u 

3 \ 

“‘ 

Si 

Grammar  & Grids 

Enterprise 
guides 
(Specific) 

OS a 

(General) 

Figure  116:  Visualization  layer  UI  style  guide  overlap 

The  OS  and  enterprise  solution  vendor  guides  overlap  significantly  at  widget  and 

archetype  levels.  In that  middle  zone,  these  competing  UI  guides  often  conflict,  leading  to 

usability  and business  goals tradeoffs  that  the application  designer  must  make.  In practice, 

this  is where  most  of the guideline  adherence  strategy  decisions  are  made. 

Anatomy  of a GUI  Style Guide 

When  you  create  a GUI  style guide,  UX best  practice  indicates  it should  contain  the following 

content: 

- 

* 

- 

- 

- 

- 

JApolicies 

- 

Nomenclature,  vocabulary,  taxonomy,  etc. 

Device  behavior  haptic  patterns 

- 

- 

- 

- 

Drag-and-drop  rules 

Gestures 

Multi-select 

Accelerator  key combinations 

Component  specifications  and  usage  rules 

Widget common  library 

Archetype  recommendations 

Business-specific  patterns 

338 

- 

- 

- 

UX  MAGIC 

Design  language  for the most  important  object-action  combinations 

Navigation  architecture 

Visual  style and branding 

- 

- 

- 

- 

- 

Color  palette 

Font  usage 

Grid  templates 

Iconography 

Photo  style policy 

Interaction  Design  Examples 

Let’s  review  a  sample  cross  section  of industry  UI  style  guide  content  in  the  FIGURES  117 
screen  sequence  covering  most  of the content  areas  listed  above  to see  how  this  plays  out  in 

practice.  All UI  style guides  cover  the  details  of their  GUI  components.  Since  those  are  well 

understood,  they have been  omitted. 

These  examples  highlight  positive  instances  where  a hint  of IxD  semantics  to  design 

pattern  mapping  is provided.  They  could  potentially  grow  to  the  point  of invalidating  my 

“myth”  claim.  However,  until  at  least  one  style  guide  provider  delivers  a  comprehensive 

document  spanning  all four UX Magic  framework  levels,  my myth claim  will  stand. 

Actions 

Most  OS  vendors  do  not  include  specific  guidance  for  actions  other  than  standard 

nomenclature  such  as  cut,  copy  and  paste.  One  small  counterexample  can  be  found  in the 

iOS  guide  which  is explicit  in the  grammar  distinction  between  the  tab  bar widget  and  the 
toolbar  widget.  Only  the  toolbar  is  supposed  to  hold  actions,  and  those  actions  must  be 
local  to the object represented  in the main  screen.  Tab bars  are  used  for navigating  between 
sections  of the  application.  Tabs  could  map  to  an  object  type  or  to  alternative  views  of a 
single object.  Since  the iOS guide lacks  a generalized  grammar  proposal,  this is not called  out 
in detail.  In the example  below  (left side),  the object would  be the user’s  photos.  The  graphic 
design  of the icons  and  use  or non-use  of labels  helps the user  differentiate  which  UI widget 
is at the bottom  of the screen. 

MYTH 

339 

iOS Tab  Bars 

iOS Toolbar 

“Tab  bar  buttons  should  not  be 
used  to  perform  actions.” 

“A toolbar  should  contain  frequently 
used  commands.” 

Figure  117a:  iOS  defines  action  rules  for two  different  widgets 

Attributes 

The  popular  star  rating  behavior  seen  in many  eCommerce  and  social  sites  is an  example 

of a guide  for a UI  attribute.  FIGURE  117B  shows  the Windows  10  UI  standard  for this  widget. 

It contains  a detailed  explanation  of the  rules  for depicting  attribute  values  and  the micro- 

interactions  associated  with  it such  as  hover,  selection  and partial  stars. 

340 

UX  MAGIC 

a 
tok kk  Ok  koko 

Awerage  rating 

entat 

fatng 

Note  The  rating control  is available  only in HTML.  There  is no  XAML  rating control. 

Example 

©  OpenTable 

: 

Figure  117b:  Windows  10  guide  specification  for  the  rating  attribute  depiction 

As  can  be seen  in this  illustration,  the  rating  attribute  has  many  expressions  including 

the  average  (large  number)  and  the  distribution  histogram.  The  rules  for  the  histogram 

include  the  related  attribute  of rating count  and  how the  average  value  is presented. 

Widgets 

A common  subset  of GUI  widgets  can  be  found  in  most  UI  guides,  though  sometimes  the 

naming  conventions  for  them  are  different.  For  example,  almost  every  guide  contains 

the  master-detail  pattern.  In  the  Oracle  Alta  guide,  the  ubiquitous  master-detail  widget 

is referred  to  by that  nomenclature;  however,  for  the  iOS  tablet,  it is  referred  to  as a split 

view.  The  terminology  difference  is because,  due  to the  tablet’s  smaller  size,  it would  rarely 

be  used  in conjunction  with  another  widget  or  within  a  larger  screen  archetype.  Also,  the 
terminology  of “split  view”  indicates  a primary  focus  on  the  graphic  design  as  opposed  to 
IxD  semantics. 

As  shown  in  FIGURE  117C,  the  interaction  logic  and  left-to-right  layout  are  common. 

MYTH 

341 

The  master  list is on  the left.  Selecting  an  item  on  the list updates  the contents  on  the right 
side of the screen. 

ORACLE  rcoseation  ame 

Ls Ried  om  B  Setar 

Users 

Richard  Shaken 

see Tie  eset Laat 
Orpanaases  von, 
Cost Comer  er 

tae  ete 
Wort Prone  Go 
Metis Prone fo) 

Score 

ttt 

o 
6 
e 
° 
o 

6 
S 

8 
Qo 

. 

Obiaag. 

- :  : 

7  : 

wT 

Oracle  Alta 

Apple  iPad  (iOS) 

Figure  117c:  Master-detail  layout  widget  in two  different  UI  guides 

Another  modern  example  of a widget  specification  that  illustrates  CM  grammar  clearly 

appears  in  FIGURE  117D.  This  feed  widget  specification  comes  from  the  SAP  Fiori  guide.  It 

depicts  two  variations  of the feed pattern,  with  and without  local  action  capability. 

John  Miller  added  a  note 

re 

£P John  Miller  added  a  note 

D7/22/2016  at 

3.00  PM 

Sample  text  for  a  note  type  item  Lorem 
ipsumior  sit  amet 

Sample  text  for  a note  type  item  Lorem 
ipsumior  sit  amet 

Jonn  Miller  added  a  call  log 

2016  at 

256  Pl 

Lorem  ipsum  dolor  sit  amet,  consectetuer 
adipiscing  efit  Aenean  commodo  ligula  eget 
dolor.  Aenean  massa 

Eot 

Delete 

iy John  Miller  added  a call  log 

0712272016 

at  256  PM 

Lorem  ipsum  dolor  sit  amet,  consectetuer 
adipiscing  elit,  Aenean  commodo  ligula  eget 
dolor  Aenean  massa 

Denise  Smith  added  an  invoice 

Edt 

Delete 

Download 

With  local 
actions 

Attributes 
only 

00  = 3 

Michael  Adams 

05/22/2016  at  11:14  PM 

Donec  quam  felis,  ultricies  nec,  pellentesque 
eu,  pretium  quis,  sem.  Nulla  consequat  massa 
quis  enim.  Donec  pede  justo,  fringilia  vel 

kJ Denise  Smith  added  an  invoice 

6/22'2016 

at §.32 PM 

invoke  (37483 
Overdue 

199.00 

c 

Open  in  Manage  Invoices  App 

& Michael  Adams 

: 

‘ 

2212016  at  11:14 PM 

Donec  quam  felis,  ultncies  nec,  pellentesque 
eu,  pretium  quis,  sem.  Nulla  consequat  massa 
quis  enim.  Donec  pede  justo,  fringilla  vel 

Figure  117d:  Fiori  feed  widget 

The details  of this feed widget specification  also  include  standard  rules  for iconography, 

342 

UX  MAGIC 

card information  hierarchy,  filtering,  and hyperlinking  rules. 

Archetype 

Archetype  pattern  specifications  can  be  found  in both  OS  and  enterprise  solution  UI  style 
guides.  FIGURE  117E  Shows  two  variations  of an  enterprise  home  page  from  the  Oracle  Alta 
guide. 

=  ORACLE  Aopication  Name 

APPLICATRINS 

g 

SOK  Ooeringdin 

API  Metwernce 

Commmuwty 

Doce 

Navigation  only 

Figure  117e:  Enterprise  home  page  archetype  variations 

Hybrid  Nav.  & Analytics 

The  version  on  the  left  treats  the  home  page  as  a  launcher  menu  archetype  pattern, 

while  the  one  on  the  right  contains  embedded  analytics  using  the  dashboard  archetype. 

Each  enterprise  suite  will feature  at least half  a dozen  home  page variations,  given the broad 

range  of functionality,  use  cases  and personas  that  need  to be supported. 

UX  archetypes  for  processes  can  also  be  identified  in  some  style  guides.  FIGURE  117F 

shows  an  archetype  pattern  for business  process  tracking  from  SAP  Fiori. 

MYTH 

Manage  Sales  Orders 

Planned  invore 
06150812 

Sales  Order 
4815162342 

Delivery 

Outbound 

Detvery  O10 

»  WD  Creat Biocked 

343 

Customer  invoice 

08150513 

Credit  Memo 

FN-2187 

Accounting 
Document  1709 

Planned  Paymeg 
Document 

5  » 

’ 

»  ©  ADissus 

Customer  invoice 
08150815 

, 

aD  ieove 

Accounting 
Document  1710 

a 
()  AD issue 

. 

Figure  117f:  Process  pattern  archetype  in SAP  Fiori 

Because  enterprise  applications  manage  many  processes  in  finance,  manufacturing, 

human  resources  and  sales,  the  example  above  almost  reaches  the  design  language  level 

once  you  drill  into  its  many  details  from  iconography  to  micro-analytics  (top  region)  to 

process  flow representation. 

Design  Language 

Snippets  of design  language  definition  can  be found  in all  the  enterprise  solution  UI  style 
guides,  but none  offer  a comprehensive  specification.  For example,  the  Salesforce  Lightning 
UI  specifies  the  interaction  and  style  for both  global  and  local  search  results.  This  must  be 
applied  consistently  across  hundreds  of screens,  if not  thousands,  or  usability  issues  will 
result.  FIGURE  1176  shows  examples  from  the  local  search  use  case.  The  query  box  location 
as  well  as  the  highlighting  style  for presenting  found  keyword  instances  in the  content,  is 
specified  across  different  archetype  page  templates. 

344 

UX  MAGIC 

33 

Sales 

Home 

Chatter 

Oppommaies ~  Cas  Tati 

Filet 

decors» 

Coman y  OG  People vy  (Oemteets ~  Report 

Mowe w 

learch 

Cavet  and  more 

sor7e22 6 

Caves 
All Change  Cases  + 

20  hems -  Sorted by Gete/Time  Opened -  Updated a  tow seconds ago 

CASE  NUMBER  w~  CHANGE  ARTA  ~ 

Database 

smopne 
Manutecturing 

SURJECT 
Downe 
My netgeac raghtnarn filler cant connect to the enernet 
BiBing in ine eraverouse 1  on hold until equipment comes ontine Mew 
few 
Detared proauction of illbers rassing concer 

w~ 

STATUS  Vv 

CASE  RECORD  TYPE 

Vv 

DATE/TIME  OPENED   / 

Inexdent 

Inaxdens 
Incident 

43/2/2087  323M 
9/4/2017 10.00 aM 
5/23/2017  943  AM 

- 

° 

nooo?) 

00002836 
90027816 

one 77815 

xOOWe  TY 

gqoo25710 

Somware 

Artiche:  Top  20 

Manufacturing, 

Manutatunng 

24 4k  mogem  can 

tounced SHMIBRE  song wen Mar Benioft Dave Moenenniot ord Frank Domnguet  fre to 
| Qevetopes  cloud Computing expertne  at Let Const Softmare  4 compery  Ne co founders # 
1990.  and sles force aUIDMATON expertne at Metropess Software  an én pronmer im tek Saket force AUTORUN 
sutrrequently  acquired  try Clartty 

Aacee comersany 

a?  fan teram 
Conguesccrs  Pill 
23  nage 
Lie 

kerOhen 
Dye Been 4t the CREM DIT INCE weet slatted  8d pou ve Dee mnetrzerts! in petting fo mhere me are nom Thane Tor pour 

Sy) 

Figure  117g:  SFDC  Lightning  UI  guides  details  for  local  search  results 

Business-Specific  Pattern 

An example  of a business-specific  pattern  from  SAP  Fiori  is shown  for the T-Account  object 

in FIGURE  117H  below.  A T-Account  is a logical representation  of a financial  ledger that tracks 

money  going  into  and  out  of a company.  It is specified  in a variety  of form  factors  ranging 

from  a wide-screen  desktop  to a mobile  device. 

Total Betance: 100,000.00 cur Fi a: © 

Debit:  600,000.00 BUR  4! 

Debit  300,000.00 BUR 

Cres 

100,006.00 EUR 
400000103 

sL0U/IO18 

a“ 
Deucruntiad  anor 
1200 Rec ersataes 
Com  center  1 
Prott  Center  1 

Credit  700,000.00 EUR  45 

7” 

te  G-  6 

ay,  ene eenners 

Shwet Accoures 

rr 
is 

lt 

Gene  100,000 G0 exer 

Come 

80.600 00 EUR 
Sa0amnO108 

206.000 00 EUR 
9400000103 

Iola 

DAL 

ad 
Orc  casted  amour? 
1200  Recrerabirs 
Cost  cone  | 
Prot  Center  1 

200,600.00 EUR 
B4000UO 123 

sLOvmis 

as 

Orsceetiad  sour 

120)  Revetvatien 
Cost  cesater  } 

Prot  Cermer  5 

Desktop 

Total Balance:  100,000.00 EUR (iy &  ® 

Debit 600,000.00EUR 

af 

ft 

(80.000.00  EUR 
oexconn63 

Onccentied  armours 
1200  Becevenes 
Cost  center  2 
Prott  Center  1 

Credit 700,000.00 BUR  42 

f 

Tablet 

Figure  117h:  Fiori  standard  for the  T-Account  object 

Understanding  the  specific  details  in this  example  is not  important.  What  is important 
is having  an  appreciation  for  the  amount  of care  taken  to  represent  such  a pivotal  object 
and  all its micro-interactions  consistently  across  a large  solution  suite  in order  to promote 
consistency,  usability  and  a common  conceptual  model,  and—in  addition—to  specify  it for 
multiple  device  form factors. 

346 

UX  MAGIC 

Dear  student  and job candidates, 
The  examples  included  in this  chapter  represent  a small  cross  section  of industry  UI style 
guide  content.  If you  become  an  employee  of one  of the  corporate  UI guide  publishers,  it 
will  have  a very direct  impact  on  the design  decisions  you  will  be allowed  to make. 

Familiarize  yourself  with  any  potential  employer’s  UI  style  guide  before  attending  an 
interview.  Be prepared  to ask the  hiring manager  deep penetrating  questions  regarding  its 
content  and  inconsistencies.  They will  appreciate  that  you  did  this  homework  in advance. 
Based  on  their  responses,  you  can  also  determine  how  rigidly  it is enforced  within  the 
company’s  product  portfolio. 

This  may  influence  your  desire  to  work  there  either  positively  or  negatively.  No  value 
judgement  on  my part is implied.  | only wish  to ensure  you  nail  the  interview. 

Graphic  Style  Examples 

UI guides  coexist  with  a corporate  branding  system  that  spans  many  media  types  including 

print,  webandtelevision  advertising. The graphic design elements  standardizedinthesebrand 

systems  include  color,  fonts,  layout  and  iconography.  They  also  can  include  photographic 

style  and  tone  of voice  instructions  for labels,  warning  messages  and  advertising  copy.  If a 

platform  custom  theming  capability  is provided,  then  many  of these  decisions  will  be made 

by the  independent  software  vendors  themselves  as  they deploy their  applications. 

The  FIGURE  118  sequence  contains  additional  reference  examples  for  graphic  style 

decisions  from a cross  section  of UI  style  guides.  As  noted  in  the  prior  Elegance  chapter, 
all graphic  design  decisions  can  impact  the  communication  effectiveness  of IxD  grammar, 
patterns  and  flow. 

Color 

Color  usage  is a prominent  graphic  element  in how content  is presented  and perceived.  Most 
UI  guides  include a color  palette  for standard  controls,  page  headers  and  footers.  They also 
include  color  palettes  for charts  used  in data visualization. 

Color  is used  to  express  meaning  in  IxD.  We  covered  this  in  great  detail  in  the  prior 
chapter  for  color  coding  content  as  well  as  using  foreground  and  background  color  in 
defining the semantic  grid. 

An example  of color  coding to suggest  the seriousness  of a UI message  appears  in FIGURE 
118A  from  Oracle  Alta.  Their  color  palette  utilizes  a color  temperature  concept  to postulate  a 
severity  scale. 

MYTH 

. 

347 

Ul Messaging  Colors 

The  color  recommendations  provide  a high  level  grouping  of colors  that  reflect  general  categories.  Please  reference  the 
framework  specifications  for messaging  tied  to the  specific  Ul components  for Jet  and  RCUX 

os 

COLOR  OPTIONS 
ADDITIONAL 

POSITIVE  & NEUTURAL  COLORS 

ERROR  & WARNING 

Few  Nare 
Mattnew 

0) You are not connected  to the internet 

Last  Narre 

Weve 
+1  (512)  767  0294 

bear 

1612 767  0294 
Re 

one 

Erna 

Mobile 
+1  (612)  767  0294 

Figure  118a:  Alta  color  coding  of user  messages  for severity 

The  Alta  UI  guide  suggests  that  positive  colors  such  as  blue  and  green  be  used  for 

confirmation  messages  while  colors  in the  yellow-to-red  spectrum  are  reserved  for errors 

and warnings.  This  is  a mainstream,  conservative  recommendation  in line  with  decades  of 

UX practice. Alta’s  specific color shades  and tints  can be seen  in the embedded  confirmation, 

information,  warning  and  error  messages  in the phone  UX examples  above. 

Fonts 
Most  OS platforms  have  a highly optimized  sans-serif  default  font that they recommend  for 
performance,  legibility  and  consistency  across  all applications.  Utilizing  this  default  font  is 
good practice  and better  than  can  be achieved  using aftermarket  fonts  for GUI  components 
and  widgets.  Font  invention  is not  a productive  way  to  distinguish  your  interaction  design 
unless  you have  a large budget  and specialty  typographic  design  skills  available. 

However,  enterprise  solution  guides  will  provide  font  guidance  regarding  color  and  all 
the typeface properties  to visually reinforce  the information  hierarchy within  their standard 
archetype  page  templates.  Example  details  include  what  font  properties  to  combine  for  a 
page  title  versus  a table  title  or  a button  label.  SAP  Fiori  contains  a proprietary  font  named 

348 

UX  MAGIC 

“72”  for web  applications.  An  example  of it, along with  their  standard  header-sizing  style 
guide recommendations,  is shown  in FIGURE  118B. 

Typography  with  72 

Enterprise 

Digital  Transformation 

Run  Simple 
Internet  of Things 

CUSTOMER  RELATIONSHIP  MANAGEMENT 

¥$€£F  0123456789 
SAP  CLOUD  PLATFORM 

Analytics 

Headlines  and  Font  Styles  for  UI  Controls 

+  Headlines  1 to 6:  titles  are  defined  in several  sizes  and  styles  that  help to visually  identify  the  context  of 

application  pages  or  grouped  content  within  the  user  interface.  Example  of headlines  include,  page  title,  object 
header  title,  list,  form,  table,  chart,  timeline  and  feed  titles. 

+  Small  text:  used  for  controls  such  as  time  stamps,  unit  of measurement,  small  bylines  (e.g.  feed). 
+  Medium  text:  the  default  text  size  used  in controls,  such  as  buttons,  inputs,  tables,  tree. 
+  Large  text:  stand  out  text  controls,  such  as  feed  author  name,  upload  collection  file  name. 

16 px 
Ae 

Large  Text 

14 PK 
0.875  rem 

econ 

vile 

12 px 

ism  “= 

General  font  sizes 

28  px 
1.75  rem 

Header  1 

22 px 
1.375  rem 

Header  2 

20 px 
1.25  rem 

Header  3 

18  px 
1.125  rem 

Header  4 

16 px 
1 rem 

Header  5 

14 px 
0.875  rem 

Header  6 

Figure  118b:  “72”  a  custom  font  designed  for  SAP  Fiori 

Layout  Grids 

Layout  is typically  managed  in  code  through  responsive  HTML  CSS  or  in  OS  code  that  is 

aware  of device  form  factors  and  display  resolutions.  Therefore,  relative  proportions,  not 

absolute  measurements,  are  generally  used  to  specify  the  layout  grid  and  control  spacing 

within  it. These  details  affect  the use  of screen  real  estate—for  example,  how many  buttons 
can  fit in a given  location  or  container  panel.  FIGURE  118¢  shows  an  example  of a layout  grid 
for data  entry forms  from  Fiori  and the instructions  to designers  on  how to utilize  it. 

MYTH 

. 

349 

Size M 

Size M of the form and simple form also has a single-column  layout within 
the responsive grid layout by default.  However, in size M the labels are 
Positioned in the same row as the corresponding  input field or value, 
and form groups are positioned  below each other. 

The 

ratio  is 2:10:0 by 

, 

Customer  Details 

sme) 

Waiassiasted 
Seunisvis’|  | Seton 

ZIP Code / City 

12345 

Maintown 

| 
beoae 

+  2 grid columns  of the responsive grid layout are used by the labels. 
*  10 grid columns  of the responsive  grid layout are used by the fields. 
*  O columns of the responsive  grid layout are used by empty columns. 

-  Please change  the default 2:10:0 according  to your app's needs  (see 
the recommended  layouts  in the Layout section). 

P 

2 

J 

Quotabon  Detaits 

Purchase 
Ore 

123456789123 

Valid From.  0909/2013 

Net Vatue 

1,000.00  EUR 

| 1200 

Label-Field  Ratio 

For each size,  you can define  how many grid columns  are used for labels 

(labelSpanXL,  labelSpanL,  labelSpanM,  labelSpans),  fields  (implicitly),  and 
empty grid columns  (emptySpanXL,  emptySpanL, 
emptySpanM,  emptySpans). 

The optional  empty grid columns  are placed  after the input elements.  They 
avoid excessive  stretching  of the input fields.  This ratio is displayed  as 
x:y:z,  where  x  is the number  of grids used by the labels,  y stands  for the 
fields,  and z  for empty columns. 

We highly  recommend  to change  the default of the label-field-ratio 
according  to your app’s  needs.  For more  information,  see the recommended 
layouts  in the Layout  section. 

Form  with  a label-fietd ratio  3:5:4 

Figure  118c:  Example  of a grid specification  for forms 

FIGURE  118D  shows  two  different  layout  examples  from  OS vendor  UI  style guides.  Often 

_  this  level  of detail  is directed  at  developers  who  will  be  extending  the  underlying  toolkit 

_when  creating  new  templates  and  custom  controls.  Typically  for UX  designers  this  degree 
_  of detail  is predefined  in the  Sketch  and  Axure  libraries  that  platform  venders  provide  to 

facilitate  fast and consistent  construction  of screen  mockups. 

ee 
ee ee ee er er ee. 

350 

Portrait 

UX  MAGIC 

Google  Material 

MS Windows 

14 OLUs (75 poets 

-——m—+j~ 

- 

|  ca 

a   ~ 

a 

a 

Minimum  width 

Maximum  width 

Fein sisrs tas) 

Ss. 

=  a 

I  . 

o * 

2. 

ao  @ 

o 

a 

Figure  118d:  Examples  of layout  specifications. 

Avatars  and  Photos 

Another  style decision  found  in many  UI guides  is the shape and visual  treatment  for avatars 

and photos.  FIGURE  118E  shows a portion  of the SAP  Fiori  avatar  rules  and  styles. 

wow?  @8 

Avatar  with  both  circular  and squared  shape 

© 
3 

Avatar  showing  an  image.  initials  and  ar  icon 

Avatar  with  initials 

Avatar  default  placeholders  for person  and product 

Figure  118e:  Style  guide  avatar  and  photo  recommendations 

MYTH 

youl 

The  use  of avatars  is common  in consumer  applications  when  the user  does  not  provide 

a  personal  photo.  However,  in medical  products,  it is typically  a  real-time  customization 

switch  used  to  de-identify  the  patient  in  EMR  screens.  While  photos  of  patients  lend  a 

nice  personal  touch  to  the  EMR  experience,  in  a  teaching  hospital  cases  are  anonymized 

to  protect  patient  privacy.  Therefore,  in  the  medical  domain,  there  are  both  style  and 

regulatory  issues  that  inform  the  usage  of both  user  photos  and  their  avatars. 

iconography 

Last  but  not  least,  we  get  to  iconography.  Icons  are  very  important  for  cross-platform 

consistency  as  well  as  internal  application  consistency.  Visual  language  toolkits  provide  a 

common  icon  library.  One  of the  largest  and  most  comprehensive  can  be  found  in Google 

Material.  A small  subset  of the Material  icon  library  appears  in FIGURE  118F. 
y 

iebaeeths= SP eeedp ss oh  Biel  lo  on © 

8  ©  2  o  *#  B-  2  BB  eB 
% 
as 

noo 

aw 

Q 

a 

o  = 
a 

as 

| 
& 

7 
©  8  & 

Object  “i 

ae 

eB  AD  Oo  SB 

8 

a0) 

& 

fe 
ss 

© 

8 

“ 

a 

6 
5 

aw  Sf  O  ©  =  4 
t  a 

ee 

TA 

© 

= 

oa  ie 
i)  |F  Iv 

Figure  118f:  Material  icon  library  subset 

Icons  can  be  used  to  represent  actions,  objects  or  attributes.  Their  symbols  may  also 
include  modifiers  such  as  a  plus,  X or  minus  to  indicate  an  object-action  pair  such  as  the 
add-alarm  icon  displayed  in the upper-right  corner  of FIGURE  1186. 

Icons  often  utilize  color.  Their  color  selection  may  have  meaning,  or  for  business 
reasons,  it may  just reinforce  corporate  branding.  Some  applications  will  contain  a mix  of 
domain-specific  icons  created  by the application  vendor  mixed  with  generic  icons  from  the 
platform vendor  for common  functions  such  as  print,  share,  date  picker and  edit. When  you 

352 

UX  MAGIC 

do this  mashup,  you  must  take  care  to maintain  visual  style  consistency;  otherwise,  it will 
look amateur,  not  elegant. 

The  Bottom  Line 

UI  style  guides  are  both  a  help  and  a  hindrance  to  optimal  UX  design.  The  challenge  in 
applying  them  is to  leverage  the  thoughtful  work  done  by the  guide’s  creators  while  you 
optimize  your  IxD  to  meet  your  specific  product  requirements.  So, you  must  be willing  to 
work  around  or  ignore  elements  when  they compromise  your  conceptual  model’s  integrity 

or  don’t  align with  your  company’s  business  model  and  requirements. 

This  tension  will  always  exist  between  designers  and  any  standards  they  are  directed 

to comply with.  When  you’re  employed  in an  organization  that  owns  the  UI  style guide,  it is 

important  to  remember  that  in design,  rule  making  and  rule  breaking  are  two  sides  of the 

same  coin.  The  only way the  standard  can  be improved  is to keep iterating  and  expanding  it 

to fit additional  use  cases.  In breaking a rule,  if the revised  approach  is proven  to be better,  it 

should  become  the new  standard  version.  The  old way should  then  be deprecated. 

| Have  a Dream 

I dream  of a future  where  industry UI style guides will be semantically  complete  enough that 
Ican  merge  the Visualization  and Myths  chapters  and  present  a unified  perspective.  Sadly,  I 
don’t  expect  that  to happen before I retire  (if ever). 

MYTH 

353 

References 

1 

2 

Mullet,  K. & Sano,  D. (1995)  Designing  Visual  Interfaces. 

Nielsen,  J. Ed.  (1989)  Coordinating  User Interfaces for Consistency;  Chapter  3: by Rosenberg, 
D.,  A cost  benefit analysis for corporate  user  interface  standards. 

CHAPTER  10 

Chess 

Do you play chess? 

Chess  is one  of the  most  complex  and  elegant  games  humans  have  invented.  The  game 
originated  in northern  India  in the  6" century  and  spread  through  Persia  to Europe  with  the 
Moorish  conquest  of Spain.  In  Europe,  during  the  15th  century,  the  game  began  to  evolve 
into  the  modern  version  we  recognize  today.  The  first  recorded  chess  tournaments  date  to 

the  1780s!. 

Chess  player skill  is measured  on  a point  system  ranging  from beginner  to grand master 

at 2,500  points.  You  may  have  experienced  (or watched  on  TV) how  a grand  master  can  play 

against  100+  different  people  in  real  time.  They  walk  quickly  around  a  room,  glancing  at 

each board  for a split second  and then  make  a move.  Invariably,  they beat  every  player  in the 

room,  even  the best  ones. 

How  do they  do  this?  The  answer  is simple:  thousands  of hours  of pattern  recognition 

experience  combined  with  elite  game  strategy  knowledge.  In  their  heads,  they  have  a 

framework:  an  optimized  conceptual  model  of  the  objects  (board  pieces)  and  possible 
actions  (board  moves)  that  they  can  instantly  apply  to  the  game’s  competitive  flow  and 
branching. 

The  evolution  from  novice  chess  player  to  a grand  master  (aka Jedi)  can  be dissected  as 

follows: 

- 

- 

- 

* 

* 

Beginner:  Just  learning  the  mechanics  (grammar)  of  how  the  pieces  move  and 
interoperate 

Intermediate:  Recognizes  structural  patterns  (visualization)  of  offense  versus 
defense 

Advanced:  Sequences  the  movement  of  pieces  (flow)  toward  the  goal  of winning 
games 

Master:  Can  intentionally  manipulate  (game  theory)  competitors  into  making  a 
poor  move 

Grand  Master:  Played  through  all  possible  combinations  of the  framework  layers 
and  elements  over  10,000  times 

CHESS 

355 

A 
a  -\ 

: 
ites 

Interaction  designers  progress  along a similar  path from  beginner  to  expert.  UX Magic 
integrates  all the moving  IxD  chess  pieces  into  a single unified  framework.  You  can  leverage 
it to accelerate  reaching  expert  status. 

For  those  at  the  beginner  level,  please  be  patient.  It  takes  practice  along  with  great 

mentors  and  a continuous  dedication  to both  the science  and craft  of IxD to reach  the master 

level.  For those  more  advanced  in your  careers,  I hope this book has added  some  new  tools  to 

your belt  and  sharpened  existing  ones. 

Today,  the  best  game  AI  systems  routinely  beat  chess  grand  masters  at  tournament 

play. Chess,  regardless  of its complexity,  consists  of a finite  set  of possibilities.  Design  does 

not.  Many  creative  professionals  believe  the  day when  AI  can  outperform  them  will  never 

come.  While  UX design  is more  complex  than  chess,  AI is already  encroaching  on  simple  UX 

production  tasks.  There  are  startups  as  well  as  large companies  investing  in this  right now. 

Certainly,  the  lower-value  foot  soldier  design  tasks  will  be progressively  delegated  to AI  as 

it continues  to evolve  upward  in creative  capability. 

UX  foot  soldiers  who  don’t  level  up  and  master  the  systems  degree  of  design  skill 
provided by an  integrated  IxD  approach  will  eventually  be replaced by a machine—probably 
sooner  than you  imagine.  I predict that the status  quo  of using intuition,  argument,  plus A/B 
}  testing  as  a design  compass  will  reliably  be outperformed  by AI  in less  than  a decade.  Why 
do I have  the  audacity  to make  this  claim?  It’s because  I am  on  the board  of a startup  that  is 
doing it right now. 

However,  like  my  favorite  science  fiction,  I also  predict  that  machines  will  not  replace 
the Jedi designer who  can  combine  the grand master’s  IxD  skills  with  true  empathy  for user 
needs.  AI  is  much  further  away  from  the  ability  to  empathize  than  it is from  the  skill  to 
create.  Great  is the power  of this  combination.  However,  with  power  comes  responsibility. 

356 

UX  MAGIC 

The Jedi  Designer  Owns  the  Chess  Board 
Defining  an  optimized  conceptual  model  before  detailed  design begins  is the responsibility 
of the  interaction  designer!  You  can’t  delegate  this  responsibility  to  other  stakeholders  or 
hide  behind  incomplete  UI style guides. 

You  are  the  minimizer  of  cognitive  load.  You  are  the  human  factors  engineer  who 

ensures  product  safety. 

You own  the conceptual  model  for your product  or service  design.  Defending  its integrity 
is what  you  get paid  for.  It is never  an  easy  assignment,  but  the  chapters  of this  book  that 

you  have  studied  to  get  to  this  point  provide  you  with  an  arsenal  of both  HCI  theory  and 

practical  tools  to level  up to the  challenge. 

The Jedi  Designer  Serves  the  People 

To paraphrase  from Design  in the Real World?,  the famous  1972  industrial  design manifesto  by 

Victor  Papanek,  no  interaction  design  is too  good  for the  common  user,  or  their  dog!  Life  is 

already  too  complex.  We  owe  them  both  the  simplest  and most  elegant  experience  possible. 

On behalf of myself and the SJSU HFES  graduate  students  who helped refine  the UX Magic 

pedagogy,  we  wish you the best  of luck as you  go forth  and  apply UX Magic  professionally  on 

a daily basis. 

Use  the force  for good!  Slay a usability  dragon  and make  the world  a better  place. 

Audaciously, 

Daniel  Rosenberg 

CHESS 

357 

References 

1 

Wikipedia  (2019)  History  of Chess.  https://en.wikipedia.org/wiki/History_of  chess 

2  Knemeyer,  D.  Follett,  J.  (2019)  Creative  Next:  AI,  Automation,  and  the  Practice  of User 

Experience  Design.  Interactions  Magazine,  May-June  issue. 

3  Papanek V. (1972)  Design for the Real  World:  Human  Ecology  and Social  Change. 

Index  of Abbreviations 

AI—Artificial  Intelligence 

API—Application  Programming  Interface 

B2B—Business  to Business  (commercial  application  category) 

BOM  —Bill  of Materials  (used  in manufacturing  software) 

CEO—Chief  Executive  Officer 

CM—Conceptual  Model 

CRM—Customer  Relationship  Management  (a category  of enterprise  applications) 

CSS—Cascading  Style Sheet 

CT—Cat  Scan  (medical  imaging  of the human  body) 

CTA—Call  to Action  (prominent  button  in UI) 

DevOps—Development  Operations 

DT—Design  Thinking 

ECO—Engineering  Change  Order 

EMR—Electronic  Medical  Record  system 

ERP—Enterprise  Resource  Planning  (commercial  application  category—e.g.,  Oracle  and 
SAP) 

FCC—Federal  Communications  Commission  (USA regulatory  agency) 

FYI—For  Your  Information 

GPS—Global  Positioning  System 

GUI—Graphical  User  Interface 

HCI—Human-Computer  Interaction 

INDEX  OF  ABBREVIATIONS 

359 

HF—Human  Factors 

HFE—Human  Factors  Engineering 

HR—Human  Resources  (department  in company) 

HIPAA—Health  Insurance  Portability  and Accountability  Act  (law covering  patient  privacy) 

IA—Information  Architecture 

IDE—Integrated  Development  Environment  (programming  UX archetype) 

IDF—Interaction  Design  Foundation 

IMO—In  My Opinion 

1SO—International  Standards  Organization 

IxD—Interaction  Design 

MCC—Microcomputer  Electronics  Consortium 

MS—Microsoft  (the software  company) 

MRU—Most  Recent  Used  list 

MVP—Minimum  Viable  Product 

OS—  Operating  System 

PIN—Personal  Identification  Number 

POV—Point  of View  (personal  perspective) 

R&D—Research  and  Development 

RGB—Red  Green  Blue 

RITE—Rapid  Iterative  Testing  (a specific  type  of usability  testing method) 

ROI—Return  on  Investment 

RPG—Role-Playing  Game 

SAAS— Software  as  a Service 

SMS—Short  Message  Service  (a text  message) 

360 

UX  MAGIC 

QA—Quality  Assurance  (software  testing) 

UCD—User-Centered  Design 

UGC—User-Generated  Content 

VP—Vice  President  (typically  for UX leadership  in a corporation) 

UI—User  Interface 

UR—User  Research 

UX—User  Experience 

YTD—Year  to  Date 

DANIEL  ROSENBERG 

UX  MAGIC 

Copyright—Daniel  Rosenberg  2019 

San  Jose,  California 

\ 

Made  in the  USA 

Monee,  IL 
04 January  2022 

87 734921  R00221 

=

=
,

.

a
e

n
e
l

w
e
e

e
e

r
c
s

O
e

—

—

r
a

 
 
 
 
 
 
 
 
 
 
 
 
UX  MAGIC  introduces  a proven,  powerful  and  comprehensive  approach  to  User 
Experience  Interaction  Design  that  improves  both  the  quality  of initial  UX designs 
as  well  as  the  speed  at which  they can  be delivered  by a factor  of 10x.  It is grounded 
in  decades  of  cognitive  science  research  and  has  been  refined  through  practical 
application  as  documented  in the dozens  of real product  design  examples  it includes. 

This  new  approach  addresses  the weakest  link  in the user  centered  design  lifecycle, 

the  point  where  features  and  user  requirements  metamorphize  into  UX  sketches, 

flows  and other tangible  design artifacts.  UX Magic substitutes  a scalable,  repeatable 

cognitive  design  method  in place of guess  work,  intuition  and endless  rounds  of A/B 

trial  and  error  testing. 

UX Magic is a deep dive  into  the most  effective  way to practice  IxD during the critical 

product  stages  of synthesis,  ideation  and design execution.  It is dedicated  to the goal 

of empowering  both  experienced  UX  practitioners  and  aspiring  students  to level  up 

and  create  outstanding  experiences  that  deliver  maximum  value  to  both  product 

users  and the organizations  that  create  them. 

Daniel  is a  prominent  UX  designer,  author  and  educator  who  invented  many 
of the  GUI  design  patterns  used  today.  In  2019  he  received  the  prestigious 
ACM  SigCHI  Lifetime  Practice  award  for  his  numerous  technical  and 
leadership  contributions  to the field. 

| 

F  pa 

ISBN  9781708061616 

781708  061616 

