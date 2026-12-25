addLayer("grv", {
  name: "Gravitrons",
  resource: "Gravitrons",
  row: 2,
  displayRow: 1,
  position: 2,
  startData() { return {
    unlocked: false,
    points: new Decimal(0),
    total: new Decimal(0)
  }},
  baseResource: "Antiparticles",
  baseAmount() { return player.anp.points },
  canBuyMax: false,
  resetsNothing: false,
  type: "static",
  exponent: 0.66,
  layerShown() {
    return hasMilestone("anp", 4) || player[this.layer].unlocked
  },
  requires: new Decimal(25000),
  gainMult() {
    let mult = new Decimal(1)
    return mult
  },
  infoboxes: {
    quantum: {
      title: "Wait, quantum mechanics?",
      body: `You come across a particle. They say it <i>holds gravity together.</i><br>
      But, you think: <i>it's just hypothetical, right?</i><br>
      <i>But you see it. That particle.</i><br>
      You decide to utilize the power of the particle. However it says it cannot be utilized more than <i>once</i> per Gravitron.
      <strong>Unless if <i>you can find a way to siphon multiple at once?</i></strong>`
    }
  },
  milestones: {
    0: {
      requirementDescription() {
        const text = "It holds gravity together... What are you doing?!"
        const array = text.split(' ')
        for (let i = array.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [array[i], array[j]] = [array[j], array[i]]
        }
        return array.join(' ') + " 1 total Gravitron."
      },
      effectDescription: "A nice x4 PL, x3 Strings and x1.25 Antiparticles to start off.",
      done() {
        return player.grv.total.gte(1)
      }
    },
    1: {
      requirementDescription: "3 total Gravitrons.",
      effectDescription: "x1.66 Antiproton, Antineutron and Antielectron effects.",
      done() {
        return player.grv.total.gte(3)
      }
    },
    2: {
      requirementDescription: "5 total Gravitrons.",
      effectDescription: "Master the first two upgrades of String, <i>multiplying their effects by 5.</i>",
      done() {
        return player.grv.total.gte(5)
      }
    },
    3: {
      requirementDescription() {
        let text = ["Mirror", "Quantum", "Never", "Insanity", `${Math.floor(Math.random() * 10)} total Gravitrons`, "How"]
        return text[Math.floor(Math.random() * text.length)]
      },
      effectDescription: "<i>Exponents already?!</i> Raise PL to the power of 1.001.",
      done() {
        return player.grv.total.gte(10)
      }
    },
    4: {
      requirementDescription: "15 total Gravitrons",
      effectDescription: "Keep <i>String buyables and challenges.</i> Oh, and gain 1% of Strings per second.",
      done() {
        return player.grv.total.gte(15)
      }
    },
    5: {
      requirementDescription: "35 total Gravitrons",
      effectDescription: "Unlock more String upgrades. Keep String upgrades 21 to 25.",
      done() {
        return player.grv.total.gte(35)
      }
    },
    6: {
      requirementDescription: "250 total Gravitrons",
      effectDescription: "Unlock Gravitron upgrades.",
      done() {
        return player.grv.total.gte(250)
      }
    },
    7: {
      requirementDescription: "1500 total Gravitrons and Gravitron Upgrade 15",
      effectDescription: "Unlock a new layer, add 1% to String generation.",
      done() {
        return false
      }
    }
  }
})
