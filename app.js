const attributionOptions = [
  { category: "Ads", option: "Facebook or Instagram ad", followUp: "Do you remember what the ad was about?" },
  { category: "Ads", option: "Google ad", followUp: "Do you remember what you searched for or what the ad said?" },
  { category: "Ads", option: "TikTok ad", followUp: "Do you remember what the ad was about?" },
  { category: "Ads", option: "YouTube ad", followUp: "Do you remember what the ad was about?" },
  { category: "AI", option: "ChatGPT", followUp: "Do you remember what you searched for?" },
  { category: "AI", option: "Claude", followUp: "Do you remember what you searched for?" },
  { category: "AI", option: "Gemini", followUp: "Do you remember what you searched for?" },
  { category: "AI", option: "Other AI", followUp: "Do you remember what you searched for?" },
  { category: "AI", option: "Perplexity", followUp: "Do you remember what you searched for?" },
  { category: "Community", option: "Amazon FBA community/forum", followUp: "Could you share a link to the post or forum?" },
  { category: "Community", option: "Discord Group", followUp: "Could you share the name of the group or an invite link?" },
  { category: "Community", option: "E-Commerce community/forum", followUp: "Could you share a link or name of the community?" },
  { category: "Community", option: "Facebook Group", followUp: "Could you share the name of the Facebook group or a link?" },
  { category: "Community", option: "Shopify community/forum", followUp: "Could you share a link to the post or forum?" },
  { category: "Community", option: "Slack Group", followUp: "Could you share the name of the group or an invite link?" },
  { category: "Email", option: "Email from doola", followUp: "Do you remember what the email was about?" },
  { category: "Events & Content", option: "doola blog post", followUp: "Could you share a link to the blog post?" },
  { category: "Events & Content", option: "Event or conference", followUp: "What was the name of the event or conference?" },
  { category: "Events & Content", option: "News article", followUp: "Could you share a link to the article?" },
  { category: "Events & Content", option: "Webinar", followUp: "Could you share a link to the webinar or the name of the event?" },
  { category: "Other", option: "Other (please specify)", followUp: "Please specify where did you first hear about us" },
  { category: "Partnerships & Affiliates", option: "Blog post or website review", followUp: "Could you share a link to the blog post or website?" },
  { category: "Partnerships & Affiliates", option: "Business service recommendation", followUp: "Which service recommended Doola?" },
  { category: "Partnerships & Affiliates", option: "Doola partner or affiliate", followUp: "Who was the partner or affiliate?" },
  { category: "Partnerships & Affiliates", option: "Podcast mention", followUp: "What was the name of the podcast?" },
  { category: "Partnerships & Affiliates", option: "YouTuber or influencer", followUp: "Who was the YouTuber or influencer?" },
  { category: "Referrals & Recommendations", option: "Accountant or bookkeeper", followUp: "Who referred you? We'd love to personally thank them if you can share their name/email" },
  { category: "Referrals & Recommendations", option: "Referred by doola customer", followUp: "Who referred you? We'd love to personally thank them if you can share their email or company with doola" },
  { category: "Referrals & Recommendations", option: "Business partner", followUp: "Who referred you? We'd love to personally thank them if you can share their name/email" },
  { category: "Referrals & Recommendations", option: "Friend or colleague", followUp: "Who referred you? We'd love to personally thank them if you can share their name/email" },
  { category: "Referrals & Recommendations", option: "Lawyer", followUp: "Who referred you? We'd love to personally thank them if you can share their name/email" },
  { category: "Referrals & Recommendations", option: "Online community mention", followUp: "Could you share a link or name of the community?" },
  { category: "Referrals & Recommendations", option: "Word of mouth", followUp: "" },
  { category: "Referrals & Recommendations", option: "YCombinator", followUp: "Could you share a link to the post or forum?" },
  { category: "Search Engine", option: "Bing Search", followUp: "Do you remember what you searched for?" },
  { category: "Search Engine", option: "Google Search", followUp: "Do you remember what you searched for?" },
  { category: "Search Engine", option: "Yahoo Search", followUp: "Do you remember what you searched for?" },
  { category: "Social Media", option: "Facebook", followUp: "Could you share a link to the post or page?" },
  { category: "Social Media", option: "Instagram", followUp: "Could you share a link to the post or profile?" },
  { category: "Social Media", option: "LinkedIn", followUp: "Could you share a link to the post or profile?" },
  { category: "Social Media", option: "Reddit", followUp: "Could you share a link to the post or thread?" },
  { category: "Social Media", option: "TikTok", followUp: "Could you share a link to the video or profile?" },
  { category: "Social Media", option: "Twitter/X", followUp: "Could you share a link to the post or profile?" },
  { category: "Social Media", option: "YouTube", followUp: "Could you share a link to the video?" },
];

const state = {
  category: "",
  detail: "",
};

const groupedOptions = attributionOptions.reduce((groups, item) => {
  if (!groups.has(item.category)) {
    groups.set(item.category, []);
  }

  groups.get(item.category).push(item);
  return groups;
}, new Map());

const categorySelect = document.querySelector("#category-select");
const detailStep = document.querySelector("#detail-step");
const detailSelect = document.querySelector("#detail-select");
const followUpStep = document.querySelector("#follow-up-step");
const followUpLabel = document.querySelector("#follow-up-label");
const followUpAnswer = document.querySelector("#follow-up-answer");
const formActions = document.querySelector("#form-actions");
const form = document.querySelector("#attribution-form");
const formError = document.querySelector("#form-error");
const resultPanel = document.querySelector("#result-panel");
const resultSummary = document.querySelector("#result-summary");
const resetButton = document.querySelector("#reset-button");
const resultResetButton = document.querySelector("#result-reset-button");

function createPlaceholderOption() {
  const option = document.createElement("option");
  option.value = "";
  option.textContent = "Select an answer";
  option.disabled = true;
  option.selected = true;
  return option;
}

function renderCategories() {
  categorySelect.replaceChildren(createPlaceholderOption());

  for (const category of groupedOptions.keys()) {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    option.selected = state.category === category;

    categorySelect.append(option);
  }
}

function renderDetails(category) {
  detailSelect.replaceChildren(createPlaceholderOption());

  if (!category || !groupedOptions.has(category)) {
    detailStep.classList.add("is-hidden");
    detailSelect.disabled = true;
    return;
  }

  for (const item of groupedOptions.get(category)) {
    const option = document.createElement("option");
    option.value = item.option;
    option.textContent = item.option;
    option.selected = state.detail === item.option;

    detailSelect.append(option);
  }

  detailSelect.disabled = false;
  detailStep.classList.remove("is-hidden");
}

function selectedDetail() {
  return attributionOptions.find(
    (item) => item.category === state.category && item.option === state.detail,
  );
}

function showFollowUp() {
  const detail = selectedDetail();

  if (!detail) {
    followUpStep.classList.add("is-hidden");
    formActions.classList.add("is-hidden");
    return;
  }

  const prompt = detail.followUp || "Anything else you remember?";
  const optional = document.createElement("span");
  optional.textContent = " (optional)";
  followUpLabel.textContent = prompt;
  followUpLabel.append(optional);
  followUpStep.classList.remove("is-hidden");
  formActions.classList.remove("is-hidden");
}

function hideError() {
  formError.textContent = "";
  formError.classList.add("is-hidden");
}

function showError(message) {
  formError.textContent = message;
  formError.classList.remove("is-hidden");
}

function resetForm() {
  state.category = "";
  state.detail = "";
  form.reset();
  followUpAnswer.value = "";
  hideError();
  resultPanel.classList.add("is-hidden");
  form.classList.remove("is-hidden");
  renderCategories();
  renderDetails("");
  showFollowUp();
}

function renderResult(payload) {
  const fields = [
    ["Category", payload.category],
    ["Detail", payload.detail],
    ["Follow-up", payload.followUpAnswer || "No answer provided"],
  ];

  resultSummary.replaceChildren(
    ...fields.flatMap(([label, value]) => {
      const dt = document.createElement("dt");
      dt.textContent = label;

      const dd = document.createElement("dd");
      dd.textContent = value;

      return [dt, dd];
    }),
  );

  form.classList.add("is-hidden");
  resultPanel.classList.remove("is-hidden");
}

categorySelect.addEventListener("change", () => {
  state.category = categorySelect.value;
  state.detail = "";
  detailSelect.value = "";
  followUpAnswer.value = "";
  hideError();
  renderDetails(state.category);
  showFollowUp();
});

detailSelect.addEventListener("change", () => {
  state.detail = detailSelect.value;
  followUpAnswer.value = "";
  hideError();
  showFollowUp();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!state.category || !state.detail) {
    showError("Please choose both required answers before submitting.");
    return;
  }

  const detail = selectedDetail();
  renderResult({
    category: state.category,
    detail: state.detail,
    followUpQuestion: detail?.followUp || "",
    followUpAnswer: followUpAnswer.value.trim(),
  });
});

resetButton.addEventListener("click", resetForm);
resultResetButton.addEventListener("click", resetForm);

renderCategories();
