import Icon from "../Icons/Icons";
import "./CategoryIcon.css";

export default function CategoryIcon({
  category,
  title = "",
  customCategories = [],
}) {
  const mapping = {
    "Food & Drinks": ["fork", "food"],
    Shopping: ["bag", "shopping"],
    Transport: ["bus", "transport"],
    Subscriptions: ["music", "subscriptions"],
    Housing: ["home", "housing"],
    Health: ["plus", "health"],
    Entertainment: ["music", "entertainment"],
    Other: ["dots", "other"],
  };
  if (category === "Income") {
    const lower = title.toLowerCase();
    if (lower.includes("freelance"))
      return (
        <div className="category-icon freelance">
          <Icon name="edit" size={17} />
        </div>
      );
    if (lower.includes("refund"))
      return (
        <div className="category-icon refund">
          <Icon name="wallet" size={17} />
        </div>
      );
    return (
      <div className="category-icon income">
        <Icon name="wallet" size={17} />
      </div>
    );
  }
  const custom = customCategories.find((item) => item.name === category);
  if (custom)
    return (
      <div className={`category-icon custom-${custom.tone}`}>
        <Icon name="tag" size={17} />
      </div>
    );
  const [icon, tone] = mapping[category] || ["dots", "other"];
  return (
    <div className={`category-icon ${tone}`}>
      <Icon name={icon} size={17} />
    </div>
  );
}
