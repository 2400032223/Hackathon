const KEY_IDEAS = "home_upgrade_ideas";
const KEY_CONTRIB = "home_upgrade_contribution";

export const loadIdeas = () => {
  const raw = localStorage.getItem(KEY_IDEAS);
  return raw ? JSON.parse(raw) : [];
};

export const saveIdeas = (ideas) => {
  localStorage.setItem(KEY_IDEAS, JSON.stringify(ideas));
};

export const loadContribution = () => {
  return localStorage.getItem(KEY_CONTRIB) || "";
};

export const saveContribution = (text) => {
  localStorage.setItem(KEY_CONTRIB, text);
};
