import { useState } from "react";
import {
  Box,
  Typography,
  FormControl,
  MenuItem,
  Select,
  Chip,
} from "@mui/material";
import "./blog_page_style.css";
import img1 from "../img/img1.png";
import img2 from "../img/img2.png";
import img3 from "../img/img3.png";
import img4 from "../img/img4.png";
import img5 from "../img/img5.png";
import img6 from "../img/img6.png";
import save from "../icone/archive-tick.svg";
import search1 from "../icone/search-normal.svg";
import Navbarr from "./Navbarr";
import { useNavigate } from "react-router-dom";

function Blog() {
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");
  const [category, setCategory] = useState("all");
  const navigate = useNavigate();

  const blog = [
    {
      id: 1,
      title: "تیلویند CSS (Tailwind)",
      desc: "طراحی سریع و مدرن رابط کاربری فقط با کلاس‌های آماده.",
      img: img1,
      writer: "نازنین",
      date: "۱۴۰۳/۰۱/۰۱",
      category: "Front-End",
      tags: ["Tailwind", "CSS", "UI", "Responsive", "Design", "FrontEnd", "Web", "Utility", "Framework", "HTML", "Component", "Layout", "Flexbox", "Grid", "Style", "Fast", "Modern", "Theme", "Typography"],
    },
    {
      id: 2,
      title: "جاوااسکریپت (JavaScript)",
      desc: "یادگیری زبان وب برای ساخت صفحات پویا و تعامل‌پذیر.",
      img: img2,
      writer: "کیان",
      date: "۱۴۰۲/۰۸/۱۰",
      category: "Front-End",
      tags: ["JavaScript", "ES6", "Programming", "Logic", "FrontEnd", "DOM", "Events", "Async", "Promise", "Array", "Objects", "Loops", "Functions", "Web", "Dynamic", "Script", "Learning", "Coding", "Syntax", "Variables"],
    },
    {
      id: 3,
      title: "پایتون (Python)",
      desc: "شروع برنامه‌نویسی با زبانی ساده و همه‌کاره، از وب تا هوش مصنوعی.",
      img: img3,
      writer: "پرنیان",
      date: "۱۴۰۲/۰۵/۱۵",
      category: "Back-End",
      tags: ["Python", "AI", "MachineLearning", "Data", "Backend", "Flask", "Django", "Pandas", "Numpy", "Script", "Automation", "Coding", "Simple", "Programming", "Beginner", "Language", "Clean", "Syntax", "Web", "Server"],
    },
    {
      id: 4,
      title: "جنگو (Django)",
      desc: "ساخت وب‌اپلیکیشن‌های قدرتمند با محبوب‌ترین فریم‌ورک پایتون.",
      img: img4,
      writer: "پارسا",
      date: "۱۴۰۱/۱۱/۲۵",
      category: "Back-End",
      tags: ["Django", "Backend", "Python", "ORM", "WebApp", "MVC", "Database", "Server", "API", "REST", "Security", "Admin", "Deploy", "Routing", "Template", "Framework", "Coding", "FullStack", "Model", "Forms"],
    },
    {
      id: 5,
      title: "ریکت (React)",
      desc: "توسعه رابط‌های کاربری مدرن و پویا با کتابخانه محبوب.",
      img: img5,
      writer: "نیلوفر",
      date: "۱۴۰۳/۰۲/۱۰",
      category: "Front-End",
      tags: ["React", "JSX", "Hooks", "Components", "UI", "FrontEnd", "State", "Props", "Router", "SPA", "JavaScript", "Modern", "Framework", "VirtualDOM", "Fast", "Web", "Design", "Dynamic", "Render", "Tree"],
    },
    {
      id: 6,
      title: "گیت و گیت‌هاب (Git & GitHub)",
      desc: "مدیریت نسخه کد و همکاری تیمی حرفه‌ای با ابزارهای ضروری.",
      img: img6,
      writer: "آرمان",
      date: "۱۴۰۱/۰۹/۰۳",
      category: "Tool",
      tags: ["Git", "GitHub", "VersionControl", "Branch", "Commit", "Push", "Pull", "Merge", "Repository", "CLI", "Workflow", "Teamwork", "Code", "OpenSource", "Tag", "Clone", "Remote", "History", "PullRequest", "DevOps"],
    },
  ];

  const filteredBlogs = blog
    .filter(
      (b) =>
        (category === "all" || b.category === category) &&
        (
          b.title.includes(search) ||
          b.desc.includes(search) ||
          b.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
        )
    )
    .sort((a, b) => (sortOrder === "newest" ? b.id - a.id : a.id - b.id));

  return (
    <Box sx={{ display: "flex", alignItems: "center", flexDirection: "column", width: "100%" }}>
      <Navbarr />
      <Box sx={{ display: "flex", justifyContent: "right" }}>
        <Typography sx={{ paddingTop: "112px", margin: "0px", fontFamily: "IranSansBold", fontSize: "2rem", paddingBottom: "3.5vh", color: "#303838" }}>
          لیست بلاگ ها
        </Typography>
      </Box>
      <Box sx={{ display: "flex", justifyContent: "center", flexDirection: "column", alignItems: "center", width: "90%" }}>
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", width: "90%" }}>
          <input value={search} onChange={(e) => setSearch(e.target.value)} className="search_box" />
          <Box sx={{ width: "20px", height: "20px", marginLeft: "-45px", display: "flex", justifyContent: "center", alignItems: "center" }}>
            <img src={search1} alt="search" />
          </Box>
        </Box>
        <Box sx={{ display: "flex", flexDirection: "row", width: "500px", justifyContent: "right", alignItems: "center" }}>
          <FormControl>
            <Select
              sx={{ width: "130px", height: "40px", bgcolor: "#ECEDED", border: "2px solid #18D3C9", borderRadius: "12px" }}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <MenuItem value="all">همه</MenuItem>
              <MenuItem value="Front-End">Front-End</MenuItem>
              <MenuItem value="Back-End">Back-End</MenuItem>
              <MenuItem value="Tool">Tool</MenuItem>
            </Select>
          </FormControl>
          <FormControl sx={{ minWidth: 150 }} size="small">
            <Select
              sx={{ width: "130px", height: "40px", bgcolor: "#ECEDED", border: "2px solid #18D3C9", borderRadius: "12px" }}
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <MenuItem value="newest">جدیدترین</MenuItem>
              <MenuItem value="oldest">قدیمی‌ترین</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "5vh",
          marginBottom: "4vh",
          paddingLeft: "5vh",
          "@media (max-width:900px)": { gridTemplateColumns: "repeat(2, 1fr)" },
          "@media (max-width:600px)": { gridTemplateColumns: "repeat(1, 1fr)" },
        }}
      >
        {filteredBlogs.map((c) => (
          <Box
            key={c.id}
            sx={{
              backgroundColor: "#fff",
              width: "95%",
              borderRadius: "16px",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
              display: "flex",
              alignItems: "end",
              flexDirection: "column",
              transition: "transform 200ms ease, box-shadow 200ms ease",
              transform: "translateZ(0)",
              cursor: "pointer",
              "&:hover": { transform: "translateY(-20px)", boxShadow: "0 18px 30px rgba(0,0,0,0.2)" },
            }}
            onClick={() => navigate(`/detail/${c.id}`)}
          >
            <Box sx={{ width: "100%", display: "flex", justifyContent: "center" }}>
              <Box sx={{ width: "90%", position: "absolute", marginTop: "2vh" }}>
                <Box sx={{ bgcolor: "white", width: "30px", height: "30px", borderRadius: "8px", position: "absolute", display: "flex", justifyContent: "center", alignItems: "center", marginTop: "8px", marginLeft: "8px" }}>
                  <img src={save} alt="save" />
                </Box>
              </Box>
              <img src={c.img} alt={c.title} className="imgall" />
            </Box>
            <Typography className="text_item">{c.title}</Typography>
            <Typography className="text_item_2">{c.desc}</Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: "6px", justifyContent: "flex-end", marginRight: "5%", marginLeft: "5%", marginTop: "8px" }}>
              {c.tags.slice(0, 6).map((tag) => (
                <Chip
                  key={tag}
                  label={`#${tag}`}
                  size="small"
                  sx={{ fontSize: "0.7rem", color: "#303838", borderColor: "#aaa", cursor: "pointer" }}
                  variant="outlined"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSearch(tag);
                  }}
                />
              ))}
            </Box>
            <Box sx={{ display: "flex", flexDirection: "row", width: "95%", justifyContent: "space-between", alignItems: "center", marginBottom: "8px", marginTop: "8px", marginRight: "5%" }}>
              <Typography sx={{ fontFamily: "IranSansRegular", fontSize: "1rem", color: "#303838", marginLeft: "5%", marginTop: "4px" }}>
                {c.date}
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "row", alignItems: "center" }}>
                <Typography sx={{ fontFamily: "IranSansRegular", fontSize: "1.3rem", color: "#303838", marginRight: "12px" }}>
                  {c.writer}
                </Typography>
                <Box sx={{ bgcolor: "#303838", width: "40px", height: "40px", borderRadius: "40px" }}></Box>
              </Box>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default Blog;
