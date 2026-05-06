/* Admin Dashboard — add/manage dresses */
(function() {
  if (sessionStorage.getItem("aa_logged_in") !== "true") { window.location.replace("login.html"); return }

  const STORAGE_KEY = "aa_dresses"
  const user = sessionStorage.getItem("aa_user") || "Admin"
  document.getElementById("greeting").textContent = `Hi, ${user}`

  // ---- Sample dresses (seeded once) ----
  const SEED = [
    { id:1, name:"Blue Silver Embroidered Wedding Gown", image:"", colour:"Blue", type:"Gown", occasion:"Wedding", embroidery:"Silver Embroidery", length:"Floor-Length", description:"A stunning floor-length blue gown with intricate silver embroidery.", price:899.99, tags:["wedding","bridal","silver","embroidered","long","elegant"] },
    { id:2, name:"Red Gold Bridal Lehenga", image:"", colour:"Red", type:"Lehenga", occasion:"Wedding", embroidery:"Gold Embroidery", length:"Floor-Length", description:"Traditional red lehenga with heavy gold embroidery.", price:1299.00, tags:["bridal","red","gold","heavy","traditional"] },
    { id:3, name:"Pink Mirror Work Sharara", image:"", colour:"Pink", type:"Sharara", occasion:"Mehndi", embroidery:"Mirror Work", length:"Ankle-Length", description:"Bright pink sharara set with colourful mirror work.", price:499.99, tags:["mehndi","pink","mirror work","festive"] },
    { id:4, name:"Gold Beadwork Reception Gown", image:"", colour:"Gold", type:"Gown", occasion:"Reception", embroidery:"Beadwork", length:"Floor-Length", description:"Luxurious gold gown with intricate beadwork.", price:1099.00, tags:["reception","gold","beadwork","luxury"] },
    { id:5, name:"White Casual Anarkali", image:"", colour:"White", type:"Anarkali", occasion:"Casual", embroidery:"Light Embroidery", length:"Long", description:"Elegant white anarkali with light thread embroidery.", price:149.99, tags:["casual","white","light","everyday"] },
    { id:6, name:"Green Organza Saree", image:"", colour:"Green", type:"Saree", occasion:"Party", embroidery:"Sequins", length:"Floor-Length", description:"Beautiful green organza saree with sequin work.", price:349.99, tags:["party","green","saree","sequins","organza"] },
    { id:7, name:"Black Heavy Embroidery Salwar Suit", image:"", colour:"Black", type:"Salwar Suit", occasion:"Formal", embroidery:"Heavy Embroidery", length:"Long", description:"Elegant black salwar suit with heavy embroidery.", price:399.99, tags:["formal","black","heavy embroidery","elegant"] },
    { id:8, name:"Navy Indo-Western Crop Set", image:"", colour:"Navy", type:"Crop Top & Skirt", occasion:"Party", embroidery:"Thread Work", length:"Medium", description:"Trendy navy blue crop top and skirt set.", price:279.99, tags:["party","navy","crop top","thread work","modern"] },
  ]

  function getDresses() {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) try { return JSON.parse(stored) } catch(e) {}
    // Seed
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED))
    return [...SEED]
  }
  function saveDresses(arr) { localStorage.setItem(STORAGE_KEY, JSON.stringify(arr)) }

  // ---- Toggle form ----
  const addSection = document.getElementById("addSection")
  document.getElementById("showAddBtn").addEventListener("click", function() {
    addSection.classList.remove("hidden")
    this.disabled = true
  })
  document.getElementById("cancelBtn").addEventListener("click", function() {
    addSection.classList.add("hidden")
    document.getElementById("addForm").reset()
    document.getElementById("preview").classList.add("hidden")
    document.getElementById("showAddBtn").disabled = false
    document.getElementById("feedback").className = "feedback"
  })

  // ---- Image upload ----
  const uploadArea = document.getElementById("uploadArea")
  const fileInput = document.getElementById("dressImage")
  const preview = document.getElementById("preview")

  uploadArea.addEventListener("click", () => fileInput.click())
  uploadArea.addEventListener("dragover", e => { e.preventDefault(); uploadArea.style.borderColor = "#B8860B" })
  uploadArea.addEventListener("dragleave", () => { uploadArea.style.borderColor = "" })
  uploadArea.addEventListener("drop", e => {
    e.preventDefault(); uploadArea.style.borderColor = ""
    if (e.dataTransfer.files[0]) { fileInput.files = e.dataTransfer.files; handleFile(e.dataTransfer.files[0]) }
  })
  fileInput.addEventListener("change", e => { if (e.target.files[0]) handleFile(e.target.files[0]) })

  function handleFile(file) {
    if (!file.type.startsWith("image/")) return
    const r = new FileReader()
    r.onload = ev => { preview.src = ev.target.result; preview.classList.remove("hidden") }
    r.readAsDataURL(file)
  }

  // ---- Submit ----
  document.getElementById("addForm").addEventListener("submit", function(e) {
    e.preventDefault()
    const g = id => document.getElementById(id)
    const name = g("dressName").value.trim(), colour = g("dressColour").value
    const type = g("dressType").value, occasion = g("dressOccasion").value
    const embroidery = g("dressEmbroidery").value, length = g("dressLength").value
    const priceRaw = g("dressPrice").value, desc = g("dressDescription").value.trim()
    const tagsRaw = g("dressTags").value.trim()

    if (!name || !colour || !type || !occasion) {
      showFeedback("Please fill all required fields (*).", "error"); return
    }

    const all = getDresses()
    const newDress = {
      id: all.length ? Math.max(...all.map(d=>d.id)) + 1 : 1,
      name, image: preview.src || "", colour, type, occasion,
      embroidery: embroidery || "", length: length || "",
      description: desc || "", price: priceRaw ? parseFloat(priceRaw) : null,
      tags: tagsRaw ? tagsRaw.split(",").map(t=>t.trim()).filter(Boolean) : [],
    }
    all.push(newDress)
    saveDresses(all)
    showFeedback("Dress saved! ✨", "success")
    this.reset(); preview.classList.add("hidden")
    renderList()
  })

  function showFeedback(msg, type) {
    const fb = document.getElementById("feedback")
    fb.textContent = msg; fb.className = "feedback " + type
    setTimeout(() => fb.className = "feedback", 4000)
  }

  // ---- Render dress list ----
  function renderList() {
    const dresses = getDresses()
    const list = document.getElementById("dressList")
    const empty = document.getElementById("emptyMsg")
    list.innerHTML = ""

    if (!dresses.length) { empty.classList.remove("hidden"); return }
    empty.classList.add("hidden")

    dresses.forEach(d => {
      const item = document.createElement("div"); item.className = "dress-item"

      if (d.image) {
        const img = document.createElement("img"); img.className = "dress-img"
        img.src = d.image; img.alt = d.name; item.appendChild(img)
      } else {
        const ph = document.createElement("div"); ph.className = "dress-img"
        ph.textContent = "📷"; item.appendChild(ph)
      }

      const info = document.createElement("div"); info.className = "dress-info"
      info.innerHTML = `<div class="dress-name">${d.name}</div>
        <div class="dress-meta">${[d.colour,d.type,d.occasion].filter(Boolean).join(" · ")} ${d.price != null ? " · $" + Number(d.price).toFixed(2) : ""}</div>`
      item.appendChild(info)

      const del = document.createElement("button"); del.className = "btn-delete"
      del.textContent = "Delete"
      del.addEventListener("click", () => {
        if (!confirm(`Delete "${d.name}"?`)) return
        const updated = getDresses().filter(x => x.id !== d.id)
        saveDresses(updated)
        renderList()
      })
      item.appendChild(del)
      list.appendChild(item)
    })
  }

  // ---- Logout ----
  document.getElementById("logoutBtn").addEventListener("click", function() {
    sessionStorage.removeItem("aa_logged_in"); sessionStorage.removeItem("aa_user")
    window.location.replace("login.html")
  })

  renderList()
})()