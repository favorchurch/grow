/* ASK GROW — static chatbot for the /grow landing page.
   Answers are grounded in the site's own content: this page (/grow — tracks,
   schedule, location, FAQ) and the courses info (/courses · favor.church/growcourses).
   No external services: keyword scoring over a local knowledge base. */

(function () {
  "use strict";

  var FALLBACK =
    "I'm not sure about that one! Try one of the quick questions below, " +
    "check the FAQ at the bottom of this page, or email info@favor.church.";

  /* knowledge base — keyword phrases -> answer (lowercase keys are matched
     against the normalized question) */
  var KB = [
    {
      keys: ["what is grow", "what's grow", "about grow", "grow mean", "what grow", "discipleship"],
      answer:
        "GROW is Favor Church's intentional discipleship pathway — a space to grow in your faith, experience freedom, and discover God's purpose for your life as you take intentional steps in your walk with Him, alongside others.",
    },
    {
      keys: ["who is grow for", "for me", "new to faith", "new to favor", "beginner", "start faith"],
      answer:
        "Whether you're new to faith, new to Favor, looking to grow deeper in your relationship with Jesus, or ready to get planted and serve in the life of our church — there's a place for you in GROW!",
    },
    {
      keys: ["foundation", "foundations"],
      answer:
        "Foundations Track — learn the basics of following Jesus: what it means to be saved, how to read the Bible, and how to grow your relationship with Him. For those new to following Jesus or recently part of Favor Church. Begins February 7, 2027.",
    },
    {
      keys: ["freedom"],
      answer:
        "Freedom Track — a journey of healing and growth. Work through past hurts, break unhealthy patterns, and become more secure in who you are in Jesus. For those seeking personal healing and a stronger identity in Jesus. Begins March 28, 2027.",
    },
    {
      keys: ["purpose"],
      answer:
        "Purpose Track — the last track of the pathway. Discover God's calling, develop your gifts, grow your heart for people, and learn to live out your faith every day. Begins May 23, 2027.",
    },
    {
      keys: ["three track", "track", "different track"],
      answer:
        "GROW has three tracks that build on one another: 1) Foundations — basics of following Jesus (begins Feb 7, 2027) · 2) Freedom — healing and identity in Christ (Mar 28, 2027) · 3) Purpose — calling, gifts, and living out your faith (May 23, 2027). Each card above has a SIGN UP NOW button.",
    },
    {
      keys: ["when", "start", "date", "begin", "schedule", "time", "sunday", "11:30", "3:00", "3pm", "11am", "what time"],
      answer:
        "Each track runs for 6 consecutive Sundays, and you can choose between the 11:30 AM or 3:00 PM class. Foundations begins February 7, 2027 · Freedom March 28, 2027 · Purpose May 23, 2027.",
    },
    {
      keys: ["where", "location", "venue", "crowne", "plaza", "address", "held"],
      answer:
        "GROW gathers on Sundays during the 11:30 AM and 3:00 PM services, in one of the function rooms at Crowne Plaza. Check the registration page for upcoming dates, times, and locations.",
    },
    {
      keys: ["how long", "duration", "weeks", "six week", "18", "sessions", "length"],
      answer:
        "Each track runs for six weeks — that's 18 sessions in total as you go through Foundations, Freedom, and Purpose.",
    },
    {
      keys: ["order", "sequence", "which first", "before", "skip"],
      answer:
        "Yes — we encourage everyone to start with Foundations, then journey through Freedom and Purpose. Each track builds on what you've learned in the previous one, helping you grow step by step.",
    },
    {
      keys: ["happen", "session like", "during", "what do", "activity", "bible", "pray"],
      answer:
        "Each session includes time in God's Word, meaningful conversations in small groups, prayer, and practical ways to live out your faith throughout the week.",
    },
    {
      keys: ["small group", "group leader", "friends", "community"],
      answer:
        "Yes! Discipleship happens best in relationship. You'll journey with the same small group and Group Leader throughout each six-week track — space to ask questions, build friendships, and grow together.",
    },
    {
      keys: ["serve", "serving", "volunteer", "ministry", "team"],
      answer:
        "We love seeing people get planted and serve in the life of our church! Serving requirements vary depending on the team, so check with the team you're interested in to find out their requirements.",
    },
    {
      keys: ["miss", "absent", "attend all", "attendance", "commit", "busy", "can't make"],
      answer:
        "We encourage everyone to commit to the full six weeks — it's the best way to build relationships and get the most out of the journey. If you can't make this round, GROW tracks run throughout the year, so you can join the next time the track runs.",
    },
    {
      keys: ["register", "registration", "sign up", "signup", "join", "enroll", "how do i get in"],
      answer:
        "Simply sign up through the link on this page — hit SIGN UP NOW on the track you want, and our team will be in touch with everything you need to know. We can't wait to grow with you!",
    },
    {
      keys: ["course", "courses", "growcourses", "discover", "other class", "more class", "finances", "finance", "steward", "leadership", "healthy relationship", "biblical wisdom", "practical tools"],
      answer:
        "Beyond the three tracks, there's always more to discover! Favor's courses are filled with practical tools and biblical wisdom — growing your faith, building healthy relationships, stewarding your finances, developing leadership, and much more. Explore them at favor.church/growcourses.",
    },
    {
      keys: ["seoul", "sel", "korea"],
      answer:
        "GROW is coming soon to Favor Church Seoul (SEL)! The Seoul page on this site has the details — Seoul track dates will be announced soon.",
    },
    {
      keys: ["brisbane", "bne", "australia"],
      answer:
        "GROW at Favor Brisbane lives at favor.church/bne/grow — including their Grow Courses, which are completely free and open to anyone.",
    },
    {
      keys: ["email", "contact", "human", "person", "talk to", "question about"],
      answer:
        "You can reach the team at info@favor.church — or check the FAQ section at the bottom of this page for the most common questions.",
    },
    {
      keys: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"],
      answer:
        "Hi there! 👋 I can help with anything about GROW — the tracks, schedules, location, registration — and our courses. What would you like to know?",
    },
    {
      keys: ["thank", "thanks", "great", "awesome", "helpful"],
      answer:
        "You're welcome! See you at GROW — Foundation. Freedom. Purpose. 🌱",
    },
  ];

  var QUICK = [
    "What is GROW?",
    "When does it start?",
    "Where is it held?",
    "What are the three tracks?",
    "Are there other courses?",
    "How do I register?",
  ];

  function normalize(s) {
    return (s || "").toLowerCase().replace(/[’'"!?,.]/g, " ").replace(/\s+/g, " ").trim();
  }

  function bestAnswer(question) {
    var q = " " + normalize(question) + " ";
    var best = null;
    var bestScore = 0;
    for (var i = 0; i < KB.length; i++) {
      var topic = KB[i];
      var score = 0;
      for (var j = 0; j < topic.keys.length; j++) {
        var k = topic.keys[j];
        if (q.indexOf(k) !== -1) score += k.split(" ").length; // longer phrase = stronger
      }
      if (score > bestScore) {
        bestScore = score;
        best = topic.answer;
      }
    }
    return bestScore > 0 ? best : FALLBACK;
  }

  document.addEventListener("DOMContentLoaded", function () {
    var fab = document.getElementById("gp-chat-fab");
    var panel = document.getElementById("gp-chat");
    var closeBtn = document.getElementById("gp-chat-close");
    var body = document.getElementById("gp-chat-body");
    var chips = document.getElementById("gp-chat-chips");
    var form = document.getElementById("gp-chat-form");
    var input = document.getElementById("gp-chat-input");
    if (!fab || !panel || !body || !form || !input) return;

    var greeted = false;

    function addBubble(text, who) {
      var b = document.createElement("div");
      b.className = "gp-chat-bubble gp-chat-bubble--" + who;
      b.textContent = text;
      body.appendChild(b);
      body.scrollTop = body.scrollHeight;
      return b;
    }

    function addTyping() {
      var t = document.createElement("div");
      t.className = "gp-chat-bubble gp-chat-bubble--bot gp-chat-typing";
      t.innerHTML = "<span></span><span></span><span></span>";
      body.appendChild(t);
      body.scrollTop = body.scrollHeight;
      return t;
    }

    function answer(question) {
      addBubble(question, "user");
      var typing = addTyping();
      window.setTimeout(function () {
        typing.remove();
        addBubble(bestAnswer(question), "bot");
      }, 550);
    }

    function greet() {
      if (greeted) return;
      greeted = true;
      addBubble(
        "Hi! I'm the GROW assistant 🌱 Ask me anything about GROW or our courses — or tap a question below.",
        "bot"
      );
      QUICK.forEach(function (q) {
        var c = document.createElement("button");
        c.type = "button";
        c.className = "gp-chat-chip";
        c.textContent = q;
        c.addEventListener("click", function () {
          answer(q);
          chips.classList.add("gp-chat-chips--used");
        });
        chips.appendChild(c);
      });
    }

    function open() {
      panel.classList.add("gp-chat--open");
      fab.classList.add("gp-chat-fab--hidden");
      greet();
      window.setTimeout(function () { input.focus(); }, 250);
    }

    function close() {
      panel.classList.remove("gp-chat--open");
      fab.classList.remove("gp-chat-fab--hidden");
    }

    fab.addEventListener("click", open);
    closeBtn.addEventListener("click", close);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = input.value.trim();
      if (!q) return;
      input.value = "";
      answer(q);
    });
  });
})();
