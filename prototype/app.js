const navItems = document.querySelectorAll(".nav-item");
const views = document.querySelectorAll(".view");
const exportBtn = document.getElementById("exportBtn");
const toast = document.getElementById("toast");
const campaignSelect = document.getElementById("campaignSelect");

const campaignMetrics = {
  "Summer Beverage Launch": ["94.2%", "68.7%", "182k", "31.3%"],
  "Fresh Breakfast Bundle": ["91.6%", "63.4%", "128k", "36.6%"],
  "Beauty Week Endcap": ["96.1%", "74.9%", "96k", "25.1%"],
};

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    const target = item.dataset.view;
    navItems.forEach((nav) => nav.classList.remove("active"));
    views.forEach((view) => view.classList.remove("active"));
    item.classList.add("active");
    document.getElementById(target).classList.add("active");
  });
});

campaignSelect.addEventListener("change", () => {
  const values = campaignMetrics[campaignSelect.value];
  const metricValues = document.querySelectorAll(".metric-value");
  values.forEach((value, index) => {
    if (metricValues[index]) metricValues[index].textContent = value;
  });
});

exportBtn.addEventListener("click", () => {
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2600);
});

