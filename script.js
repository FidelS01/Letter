$(document).ready(function () {
  const envelope = $("#envelope");
  const options = $("#options");
  const noBtn = $("#no-btn");

  createFloatingBackground();

  $("#open").click(openEnvelope);
  envelope.click(openEnvelope);

  $("#reset").click(function () {
    envelope.addClass("close").removeClass("open");
    options.hide();
    $("#controls").show();
    document.getElementById("romantic-music").pause();
  });

  function openEnvelope() {
    envelope.addClass("open").removeClass("close");
    burstConfetti();
    const audio = document.getElementById("romantic-music");
    audio.volume = 0.5;
    audio.play();

    setTimeout(() => {
      $("#controls").hide();
      options.fadeIn();
    }, 1000);
  }

  noBtn.on("mouseenter touchstart", function () {
    const maxX = window.innerWidth - noBtn.outerWidth() - 50;
    const maxY = window.innerHeight - noBtn.outerHeight() - 50;
    const randomX = Math.max(50, Math.floor(Math.random() * maxX));
    const randomY = Math.max(50, Math.floor(Math.random() * maxY));
    noBtn.css({ position: "fixed", left: randomX + "px", top: randomY + "px", zIndex: 999 });
  });

  $("#yes-btn").click(function () {
    $(".envlope-wrapper, .reset").fadeOut();
    $("#success-screen").fadeIn(1000);
    for (let i = 0; i < 40; i++) setTimeout(burstConfetti, i * 100);
  });

  function createFloatingBackground() {
    const bg = document.getElementById('floating-bg');
    for (let i = 0; i < 45; i++) {
      const p = document.createElement('div');
      p.className = 'floating-particle';
      p.style.width = p.style.height = (Math.random() * 15 + 10) + 'px';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDuration = (Math.random() * 10 + 10) + 's';
      p.style.animationDelay = (Math.random() * 20) + 's';
      bg.appendChild(p);
    }
  }

  function burstConfetti() {
    const container = document.querySelector(".hearts");
    for (let i = 0; i < 15; i++) {
      const c = document.createElement("div");
      c.className = "confetti";
      c.style.left = Math.random() * 100 + "%";
      c.style.setProperty("--x", (Math.random() * 200 - 100) + "px");
      container.appendChild(c);
      setTimeout(() => c.remove(), 1800);
    }
  }
});