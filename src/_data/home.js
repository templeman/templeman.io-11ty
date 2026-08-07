/**
 * Copy for the two fixed bands on the home page. These were hardcoded in the
 * Hugo partials `stuff-i-do.html` and `about-me.html`; keeping them as data
 * makes them editable without touching templates.
 */
export default {
  services: {
    heading: "Stuff I Do",
    items: [
      {
        icon: "icon-compass.svg",
        title: "Strategy",
        body: "A solid web presence goes beyond contact info. A website that is planned with intention is a website that works for you.",
      },
      {
        icon: "icon-brush.svg",
        title: "Design & Branding",
        body: "I can help spot ways to strengthen your brand identity, and make sure that identity comes across online.",
      },
      {
        icon: "icon-code.svg",
        title: "Development",
        body: "As a full-stack developer, I can build what you need, whether that's a simple landing page or a full-fledged web application.",
      },
      {
        icon: "icon-tools.svg",
        title: "Integrations",
        body: "Depending on your goals, I identify and incorporate third-party services that help complete your web presence.",
      },
      {
        icon: "icon-book.svg",
        title: "Education",
        body: "A site launch is only a beginning. I teach you how to take charge of your web presence so you can keep your content fresh, accurate, and engaging.",
      },
      {
        icon: "icon-comments.svg",
        title: "Support",
        body: "Rest easy knowing that someone has your back. I offer on-demand support so you're never left in the lurch.",
      },
    ],
  },

  about: {
    heading: "A little about me",
    paragraphs: [
      "I am a creative professional based in Portland, Oregon. I specialize in full-stack web design and development, but I’m at my best when I get to draw on my background in art to solve creative problems in whatever forms they take – everything from designing album covers to building websites.",
    ],
    // Rendered with the .spoon-icon hook, which appends the spoon glyph.
    closer: "In short, I live for A-Ha moments. That, and chocolate cereal.",
  },

  cta: {
    heading: "Say Hi",
    body: "I am currently unavailable for freelance work.<br>However, if you want to talk to me about a project, or just fancy saying hi, please do get in touch.",
    label: "Message Me",
  },
};
