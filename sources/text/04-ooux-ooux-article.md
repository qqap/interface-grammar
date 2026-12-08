What is OOUX?
Community
Services ↗
Contact Us
Get Training
Cookie Consent

By clicking “Accept”, you agree to the storing of cookies on your device to enhance site navigation, analyze site usage, and assist in our marketing efforts. View our Privacy Policy for more information.

DenyAccept
Article
Object-Oriented UX
October 2015
|
15 mins
Sophia V. Prater
Founder of Rewired UX, Chief Evangelist for OOUX
and Certified OOUXer

The original OOUX manifesto. You'll learn why designing "objects first" is pivotal and how it helps you define the core structure of your system. The process has evolved over the years into Sophia's ORCA process, but this 2015 article is still a great place to start.

Image Credit: Sue Lockwood

In June 2012, while working at CNN.com, I was tasked with designing the user experience of election night. The next five months of my life would be dedicated to that single night—but success to me had nothing to do with who won. I was concerned with findability, data visualization, a shape-shifting canvas, and how the hell mouse-over flyouts were going to work on an iPhone. For the first time in history, CNN.com was releasing a responsive experience. And, for the first time in history, I was going to design a responsive experience.

The stakes were high. Election night is like Super Bowl Sunday for CNN.com. If well executed, it’s one of the highest revenue nights in a four-year cycle. To add to the pressure, we were on a tight timeline with a deadline that was not going to budge. November 6th or bust.

Then I learned that the first development sprint kicked off in four days. Four days?! My project manager calmly told me, “Don’t worry. The devs only need one template for the first sprint. While they are building the first template, you can move on to the next.”

Huh? How was I supposed to design a cog in a machine without first roughing out the design of the machine?

Thinking myopically worked okay when we were designing in pages on fixed screen sizes; we could get away with quilting together pieces designed in silos. I was pretty clueless about responsive design, but I did know that we’d need a clean and simple system, not pages strung together. And as all engineers and designers know, the more moving parts in a system, the more opportunities for disaster.

So during those first four days, I did not wireframe one disconnected template. Instead, I blocked out a holistic system made of reusable, interchangeable parts. Here’s what it looked like:

‍

The diagram of the proposed election night experience I first presented to the CNN.com team

‍

I presented this diagram to a conference room of stakeholders who expected to review a single “finished” template. I demonstrated that I had reduced the number of components and templates compared to our 2008 design, and that the new system was simple enough to fit on one 8.5 × 11 sheet of paper! Thankfully, a critical mass of people in the room saw the value of what I presented: less stuff to build.

The diagram I churned out in 2012 was far from perfect, mostly in that I was trying to do too much too soon. I jumped the gun on implementation, blocking out flyouts and bar graphs. I was still thinking desktop-first, worrying about positioning, as opposed to prioritization. I packed in a premature homepage, a cover sheet for the experience (which I would now design last). I took a stab at persistent top-level navigation, instead of focusing on the content modules first.

Although imperfect, the spirit of the diagram, and the thinking behind it, hit a chord with me. It wasn’t a sitemap; it showed no hierarchy. It wasn’t a storyboard; it didn’t block out a task flow. Instead, this diagram mapped out a system of things. And it changed the way I do UX.

Stripping away interaction, persistent navigation, homepage, and layout, here’s the diagram that I would have created then if I knew what I know now, showing a system of three objects: States, Races, and State-Race Results.

‍

How I’d present the election night experience if I were designing it today.

‍

It worked: our responsive election night turned out to be the Super Bowl Sunday CNN executives hoped for. But we did it by the skin of our teeth, working late nights and weekends to make sure the design performed on a myriad of devices. I’m not sure we could have pulled it off with a design any more complex.

Today, I’ve evolved this trial-by-fire experience into a proven, structured object-based process. In this article, I will introduce object-oriented UX, share my process of object mapping, and help you start doing it yourself.

‍

Mobile first, content first, and objects first
Always separate thinking about real-world things from the documents which describe those things. Resource before representation.

Mike Atherton

It took me about about a year to retrain myself to truly think mobile first, but today, I do so even when designing desktop-only software applications. To me, mobile first simply means forced prioritization. It means think about layout later. Start with a single column “design” (also known as a list), and force yourself to prioritize content and functionality with sequential ranking.

This approach dovetails nicely with the concept of content first: “content-out design” as opposed to “canvas-in” design. You have to know what you’re saying before you can prioritize it.

Sometimes, this means having real-deal copy first—particularly when you’re working on a site with a critical mass of evergreen or instructional copy that can be organized, prioritized, analyzed, and updated before design work begins.

But if you are working on a site that is 99 percent instantiated objects (news articles, products, campaigns, donations), there’s no way to build a complete copy deck up front—or ever. Instead of prioritizing actual copy, I have to think in objects.

That’s OOUX: putting object design before procedural action design, and thinking about a system through the lens of the real-world objects in a user’s mental model (products, tutorials, locations), not digital-world actions (search, filter, compare, check out). We determine the actions after first defining the objects, as opposed to the traditional actions-first process that jumps straight into flows, interactions, and features.

‍

OOUX is powerful

Newsflash! This is how your backend engineers work. In the ’80s, the software engineering community began to transition from procedural languages to object-oriented languages, which have benefits like code reuse, data encapsulation, and easier software maintenance. Most programmers bring your designs to life using object-oriented languages like Java, Ruby, Python, C++ or C#.

Engineers start their process by mapping out the objects that make up the problem domain—something UXers should be doing from day one. When they look at your wireframes or prototypes, they first reverse-engineer your design to parse out the objects. They think, “How will object X talk to object Y? Will object A be made up of lots of object Bs? Which attributes will each object have? Will this class of objects inherit from that class of objects?”

On the web, we develop object-orientedly, but still design procedurally, focusing on drill-down hierarchy or linear task flows. But there’s another option. In his 1995 book, Designing Object Oriented User Interfaces, designer and engineer Dave Collins argues that basing both front-end and backend design on object-oriented principles “brings coherence to the software development process. Object-orientation reveals deep structural correspondences between the artifacts of analysis, design, and implementation.”

Defining objects that mimic the mental model of your users provides a scaffolding for team communication. It gives you a shared language. On top of team cohesion, designing object-orientedly can also help you:

match your user’s mental model, improving their experience
ensure simplicity, reducing any accidental complexity due to extraneous design elements
grow and maintain your product: objects can be iterated on without affecting the rest of the system and new objects can be gracefully folded in (as opposed to tacking on features)
build better APIs with portable, independent objects
get SEO brownie points from structured content and valuable cross-linking

Then, there’s my favorite justification: OOUX helps you bake in more-crucial-than-ever contextual navigation. In other words, it helps users get to content through content.

Persistent navigation might be hidden, hamburgered out of sight when a user is on a small screen. But even on 17-inch monitor, the most beautiful pinned-to-the-top navigation might still get ignored. When a user visits a site for the first time, they often gravitate to the big shiny objects, using the navigation or search bar only as a backup plan. As Val Jencks neatly summed up, “We go to content on the page first. The top navigation is the fire escape.”

If a user is reading a recipe, where might they want to go next? We should anticipate how they might want to explore based on the recipe they are reading, and not leave it up to them to peck through a hierarchical menu or come up with a search term. And we certainly should not leave them with a few “related recipes” and consider our work done. They might want to see all the recipes that the chef has posted. Or maybe they want to see more recipes that use swiss chard, pivoting by ingredient?

If we are thinking object-orientedly, we will experiment with ways that each object might relate to other objects, looking beyond the obvious. Maybe chefs have favorite ingredients? In the object-oriented design below, a user can continually explore instances of these three objects (recipe, chef, ingredient) without ever hitting a dead end. The content is the navigation, and it’s all in context.

‍

In this object model, recipes, chefs, and ingredients are interconnected, allowing continuous exploration.

‍

If this concept feels familiar, you’ve probably read about or practiced content modeling. In the past five years, many information architects (see Mike Atherton’s work) and content strategists (see Rachel Lovinger’s work) have started focusing on systems of reusable content types, and becoming more involved in the design of CMSes: the content creator, not just the end-user, is a primary user.

In her book Content Everywhere, Sara Wachter-Boettcher encourages us to model our content before diving into wireframes and interaction design:

Content modeling gives you systematic knowledge; it allows you to see what types of content you have, which elements they include, and how they operate in a standardized way.

Unfortunately, the art of content modeling is still unfamiliar to many UX designers, who hear “content” and assume it doesn’t apply to them. This is especially true for UXers who deal with software as a service or product design: strategies involving content sometimes fall on deaf ears.

‍

Object mapping

Object mapping, my process behind OOUX, is content modeling for designers who do not deal with content in the traditional sense, but still need to design systems—and not just systems of implementation. While a tight collection of reusable templates and modules is invaluable, those design patterns don’t hold meaning for a user unless they’re backed by a system of real-world objects that matches that user’s mental model. Focus first on designing the system of real-world objects, then on designing a system of implementation to bring it all to life. This is the linchpin of all my design work, because it transforms goals into an executable system that meets those goals.

Get out your sticky notes, grab your team, and clear some wall space—I’d like to walk you through my process.

‍

Step 1: Extract objects from goals

One of my favorite perks of object mapping is that it provides a perfect bridge from goals to design. Instead of haphazardly whiteboarding A Beautiful Mind-style, object mapping provides a neat framework to move from strategy to design. (Please continue to go all John Nash at the whiteboard, but create an object map first. It will give your wild creativity a solid foothold.)

As an example, let’s say we are building an application to help home improvement brands connect to DIYers. After user interviews, a competitive analysis, and discussions with stakeholders, we have our brief:

Give DIYers an outlet to post their home improvement challenges, soliciting potential solutions from product companies (brands). DIYers get expert solutions to their challenges and brands get exposure.

DIYers can search and browse existing challenges, commenting on the proposed solutions.
Brands can search and browse for open challenges that might be a good fit for one of their products.
Brands can create solutions that feature one or more of their products.
DIYers can close a challenge after a solution has been chosen, and later follow-up on how well the solution worked.
Brands can create a library of solutions that can be reused on various challenges.

To extract the objects, we basically highlight the nouns.

‍

Highlighting the nouns in our project brief is the first step to mapping our objects.

‍

Recognizing nouns is first-grade simple, but extracting objects does require some subtle art:

We pay special attention to nouns that keep popping up, like challenge and solution. Those will be important objects.
We ignore the abstract noun exposure, as this describes a fluffy concept we hope will emerge from our system, not a tangible object that will be part of our system.
We ignore library because this is simply a collection of other objects (solutions). Watch out for words like calendar, catalog, or map. These are usually just fancy list-views of the core object: an event, product, or location, respectively. For example, most systems that deal with locations will have a single (perhaps filterable) map view. The map is a design mechanism, not an object itself.
We infer an object from two actions: “commenting on” and “following up.” Obviously, we will need some sort of comment object.
We note that a challenge object needs multiple states: posted, in progress, closed, and closed with feedback.

From this 10- to 15-minute exercise, we have the main building blocks of our system. Let’s write each object on a blue sticky.

‍

We write each object on its own sticky note to visualize the building blocks of our system.

‍

Next, we need to define what the objects are made of.

‍

Step 2: Define core content of objects
Content modeling requires you to simultaneously understand your goals at the highest level and get intimate with your content’s most minute attributes.

—Sara Wachter-Boettcher, Content Everywhere

Quite. We just determined the macro building blocks of our system, and now we must determine the most granular elements of each. This activity is often reserved for eleventh-hour detailed design, but defining elements while in the medium of sticky notes is liberating—when you start sketching a little later on, you can focus on more creative aspects. Also, having early conversations about what makes up each object can help you avoid moments late in the game where an important element is left off (or extraneous) and the change needs to be made across several design documents.

Most importantly, you can have conversations with your team such as, “Should DIYers be able to add their budget onto a challenge?” before non-designers are looking at wireframes or layout. This helps keep conversations focused, rather than getting stuck on something like the icon for budget.

At this point in the process, I separate two types of elements: core content and metadata. Core content, like text and images, goes on yellow stickies. Metadata—any data that a user might sort or filter on—I put on red stickies.

‍

The granular elements of each of our objects are mapped out with additional sticky notes.

‍

If your team isn’t sure about a potential piece of content, write it down anyway and just add a question mark. Move on and return to it later.

‍

Step 3: Nest objects for cross-linking

And now the system comes alive. Do a series of thought experiments for each object. Starting with one object, consider ways that each of the other objects can “nest” inside that given object. As you nest objects, you are defining the relationships between them, and, implicitly, the contextual navigation as well. Using blue stickies, experiment with how each object might nest its other sibling objects.

‍

We finish out the model by adding sticky notes that show how other content objects can “nest” within each object.

‍

For example, here’s how that conversation might go for our challenge object:

DIYer: “Easy, the DIYer is the author of the challenge.”
Solution: “This is the main nested object of a challenge. We need to show all solutions posted to this challenge.”
Brand: “Eh, not really? Brand will be a part of the solution modules (as an author of the solution), but probably not directly nested into a challenge.”
Product: “Again, part of a solution, not directly nested. Huh. Unless DIYers can post the products they already have at home?”
Comment: “Hmmm. Probably relegated to solution…should we keep all commenting on the solution? Or should brands and DIYers perhaps be able to post questions directly to the challenge? We need to explore this more.”

Note that not everything is figured out. Some items, like the commenting discussion, might be best resolved during sketching—but you will be intentionally exploring an identified design problem, as opposed to that problem catching you by surprise.

‍

Step 4: Forced ranking

Ugh. This is the most diabolically difficult step. In the prior steps, it’s very important that you wrote each element and nested object on separate stickies. Why? Because now we need to reorder the elements, from most to least important.

‍

Our object model, reordered based on how important each element is.

‍

This ordered list does not necessarily provide a direct representation of what will be at the top and the bottom of the screen. In design, priority might manifest in size or color. Low-priority content might be placed at the top of the screen, but in a collapsed panel (yay, progressive disclosure!). So reassure your team that we are simply prioritizing and not designing.

While prioritizing, imagine which elements will be most important to your users. Which bits are must-have information and which are nice-to-have? When considering metadata, think about the most important sorting and filtering mechanisms. If the default sorting will be by “popularity,” then “number of DIYers who like this” will be high priority.

‍

A new foundation and framework

Now you have an object-based system derived straight from goals. But keep in mind that while this activity provides a foundation for designing an implementation system, interactions, and persistent navigation, it doesn’t carve any decisions in stone. It’s a first draft! As you iterate, objects and elements will be introduced, eliminated, and reprioritized. Your object map provides a framework for continued conversation and collaboration: with your client, your design team, and your developers.

OOUX is not a new end-to-end process; it’s a new ingredient to add to your current process. It adds clarity, simplicity, and cohesion—to how you design, and to the products you release into the world.

‍

---

‍

Originally published on A List Apart

No items found.
Spotlighted Resources
Podcast Episode
NN/g UX Podcast - What is Object-Oriented UX
Mar 21, 2025
|
42 Minutes
Sophia V. Prater
Founder of Rewired UX, Chief Evangelist for OOUX
and Certified OOUXer

UX practitioners often struggle with shifting requirements and increasing product complexity. Object-Oriented UX (OOUX) offers a structured approach to simplify digital products by focusing on core objects rather than pages or screens. Sophia Prater explains on the NN/g UX Podcast how OOUX improves usability, reduces inconsistencies, and streamlines collaboration across teams.

Listen
Article
Object-Oriented UX
Oct 19, 2015
|
15 mins
Sophia V. Prater
Founder of Rewired UX, Chief Evangelist for OOUX
and Certified OOUXer

The original OOUX manifesto. You'll learn why designing "objects first" is pivotal and how it helps you define the core structure of your system. The process has evolved over the years into Sophia's ORCA process, but this 2015 article is still a great place to start.

Read
Search all resources
Subscribe to the UX Level-Up Podcast

Every 2-3 Thursdays

A dive into the weeds on UX systems, information architecture, human psychology, data wrangling, structured content, UX process, and above all simplifying the complex.

See all episodes
Sign up for the OOUX Newsletter

Keep up to date on the latest OOUX news!

Get on this list if you are interested in getting the latest news on OOUX thinking, the best deals on OOUX events, and some behind-the-scenes stories of life at Rewired HQ.

Sign up

designed, built, and maintains this place

OOUX.com was designed by Rewired’s CEO and OOUX’s chief evangelist, Sophia Prater. Sophia teaches the OOUX Certification Program and is the creator of the ORCA methodology. Talk to her about #OOUX on The OOUX Forum.

It was built by Luke Prater, Rewired’s CTO, Illustrator, and writer. Luke also created all the illustrations here.

Subscribe to the OOUX Newsletter

This site is here to serve you. Got feedback? Email the team at Hello@rewiredux.com

Terms & Conditions and Privacy Policy

© 2026 SophiaVUX, LLC. All rights reserved.