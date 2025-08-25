import React, { useState } from "react";
import {
  Search,
  Plus,
  Star,
  Archive,
  Tag,
  Calendar,
  Clock,
  Edit3,
  Bookmark,
  Share2,
  MoreVertical,
  ArrowLeft,
  Filter,
  Grid,
  List,
  Menu,
  X,
  Home,
  FolderOpen,
  Heart,
  Trash2,
  Settings,
  User,
} from "lucide-react";

const NotesApp = () => {
  const [currentView, setCurrentView] = useState("list");
  const [selectedNote, setSelectedNote] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("list");
  const [filterBy, setFilterBy] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const sampleNotes = [
    {
      id: 1,
      title: "Project Roadmap 2024",
      content:
        "Key milestones and deliverables for the upcoming product launch. Focus on user experience improvements and performance optimizations...",
      tags: ["work", "planning", "roadmap"],
      category: "Work",
      isFavorite: true,
      isArchived: false,
      createdAt: "2024-01-15",
      updatedAt: "2024-01-20",
      color: "#ff6b6b",
    },
    {
      id: 2,
      title: "Learning JavaScript Frameworks",
      content:
        "Comparison between React, Vue, and Angular. React seems to have better ecosystem support, while Vue has simpler learning curve...",
      tags: ["javascript", "frameworks", "learning"],
      category: "Development",
      isFavorite: false,
      isArchived: false,
      createdAt: "2024-01-14",
      updatedAt: "2024-01-19",
      color: "#4ecdc4",
    },
    {
      id: 3,
      title: "Book Recommendations",
      content:
        "1. Atomic Habits by James Clear 2. The Design of Everyday Things by Don Norman 3. Thinking, Fast and Slow by Daniel Kahneman...",
      tags: ["books", "reading", "recommendations"],
      category: "Personal",
      isFavorite: true,
      isArchived: false,
      createdAt: "2024-01-13",
      updatedAt: "2024-01-18",
      color: "#45b7d1",
    },
    {
      id: 4,
      title: "Meeting Notes - Q1 Review",
      content:
        "Discussed quarterly performance metrics. Revenue up 23% compared to last quarter. Key action items: improve customer onboarding...",
      tags: ["meetings", "quarterly", "review"],
      category: "Work",
      isFavorite: false,
      isArchived: true,
      createdAt: "2024-01-12",
      updatedAt: "2024-01-17",
      color: "#f7b731",
    },
    {
      id: 5,
      title: "Travel Ideas for Summer",
      content:
        "Potential destinations: 1. Japan - cherry blossoms, culture, food 2. Iceland - northern lights, hot springs 3. New Zealand - adventure sports...",
      tags: ["travel", "summer", "planning"],
      category: "Personal",
      isFavorite: true,
      isArchived: false,
      createdAt: "2024-01-11",
      updatedAt: "2024-01-16",
      color: "#a55eea",
    },
    {
      id: 6,
      title: "UI Design Inspiration",
      content:
        "Collection of beautiful UI patterns and design systems. Dribbble finds, Behance projects, and innovative interaction patterns...",
      tags: ["design", "ui", "inspiration"],
      category: "Design",
      isFavorite: false,
      isArchived: false,
      createdAt: "2024-01-10",
      updatedAt: "2024-01-15",
      color: "#26de81",
    },
  ];

  const categories = [
    { name: "All", icon: Home, count: sampleNotes.length },
    {
      name: "Work",
      icon: FolderOpen,
      count: sampleNotes.filter((n) => n.category === "Work").length,
    },
    {
      name: "Personal",
      icon: User,
      count: sampleNotes.filter((n) => n.category === "Personal").length,
    },
    {
      name: "Development",
      icon: FolderOpen,
      count: sampleNotes.filter((n) => n.category === "Development").length,
    },
    {
      name: "Design",
      icon: FolderOpen,
      count: sampleNotes.filter((n) => n.category === "Design").length,
    },
  ];

  const quickActions = [
    {
      name: "Favorites",
      icon: Heart,
      count: sampleNotes.filter((n) => n.isFavorite).length,
      filter: "favorites",
    },
    {
      name: "Archived",
      icon: Archive,
      count: sampleNotes.filter((n) => n.isArchived).length,
      filter: "archived",
    },
    {
      name: "Recent",
      icon: Clock,
      count: sampleNotes.length,
      filter: "recent",
    },
  ];

  const filteredNotes = sampleNotes.filter((note) => {
    const matchesSearch =
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      );

    const matchesFilter =
      filterBy === "all" ||
      (filterBy === "favorites" && note.isFavorite) ||
      (filterBy === "archived" && note.isArchived) ||
      filterBy === "recent";

    const matchesCategory =
      selectedCategory === "All" || note.category === selectedCategory;

    return (
      matchesSearch &&
      matchesFilter &&
      matchesCategory &&
      (filterBy === "archived" ? note.isArchived : !note.isArchived)
    );
  });

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setFilterBy("all");
    setSidebarOpen(false);
  };

  const handleQuickActionSelect = (filter) => {
    setFilterBy(filter);
    setSelectedCategory("All");
    setSidebarOpen(false);
  };

  const Sidebar = () => (
    <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <h2 className="sidebar-title">My Notes</h2>
        </div>
        <button className="sidebar-close" onClick={() => setSidebarOpen(false)}>
          <X className="sidebar-close-icon" />
        </button>
      </div>

      <div className="sidebar-content">
        {/* Quick Actions */}
        <div className="sidebar-section">
          <h3 className="sidebar-section-title">Quick Access</h3>
          <nav className="sidebar-nav">
            {quickActions.map((action) => (
              <button
                key={action.name}
                className={`sidebar-nav-item ${
                  filterBy === action.filter ? "sidebar-nav-item-active" : ""
                }`}
                onClick={() => handleQuickActionSelect(action.filter)}
              >
                <action.icon className="sidebar-nav-icon" />
                <span className="sidebar-nav-text">{action.name}</span>
                <span className="sidebar-nav-count">{action.count}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Categories */}
        <div className="sidebar-section">
          <h3 className="sidebar-section-title">Categories</h3>
          <nav className="sidebar-nav">
            {categories.map((category) => (
              <button
                key={category.name}
                className={`sidebar-nav-item ${
                  selectedCategory === category.name
                    ? "sidebar-nav-item-active"
                    : ""
                }`}
                onClick={() => handleCategorySelect(category.name)}
              >
                <category.icon className="sidebar-nav-icon" />
                <span className="sidebar-nav-text">{category.name}</span>
                <span className="sidebar-nav-count">{category.count}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Popular Tags */}
        <div className="sidebar-section">
          <h3 className="sidebar-section-title">Popular Tags</h3>
          <div className="sidebar-tags">
            {[
              "work",
              "personal",
              "planning",
              "design",
              "learning",
              "travel",
            ].map((tag) => (
              <button
                key={tag}
                className="sidebar-tag"
                onClick={() => setSearchTerm(`#${tag}`)}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sidebar Footer */}
      <div className="sidebar-footer">
        <button className="sidebar-settings">
          <Settings className="sidebar-settings-icon" />
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );

  const NoteCard = ({ note, isGrid = false }) => (
    <div
      className={`note-card ${isGrid ? "note-card-grid" : "note-card-list"}`}
      onClick={() => {
        setSelectedNote(note);
        setCurrentView("detail");
      }}
    >
      <div
        className={`note-color-indicator ${
          isGrid ? "note-color-grid" : "note-color-list"
        }`}
        style={{ backgroundColor: note.color }}
      ></div>

      <div className="note-content">
        <div className="note-header">
          <h3
            className={`note-title ${
              isGrid ? "note-title-grid" : "note-title-list"
            }`}
          >
            {note.title}
          </h3>
          {note.isFavorite && <Star className="favorite-star" />}
        </div>

        <p
          className={`note-excerpt ${
            isGrid ? "note-excerpt-grid" : "note-excerpt-list"
          }`}
        >
          {note.content}
        </p>

        <div className="note-tags">
          {note.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="tag">
              #{tag}
            </span>
          ))}
          {note.tags.length > 3 && (
            <span className="tag">+{note.tags.length - 3}</span>
          )}
        </div>

        <div className="note-footer">
          <span className="note-date">
            <Clock className="clock-icon" />
            {new Date(note.updatedAt).toLocaleDateString()}
          </span>
          <span className="note-category">{note.category}</span>
        </div>
      </div>
    </div>
  );

  const ListView = () => (
    <div className="app-layout">
      <Sidebar />
      <div className="main-area">
        {/* Header */}
        <header className="app-header">
          <div className="header-content">
            <div className="header-top">
              <div className="header-left">
                <button
                  className="sidebar-toggle"
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                >
                  <Menu className="sidebar-toggle-icon" />
                </button>
                <div className="header-title-section">
                  <h1 className="app-title">
                    {selectedCategory !== "All"
                      ? selectedCategory
                      : filterBy === "favorites"
                      ? "Favorites"
                      : filterBy === "archived"
                      ? "Archived"
                      : filterBy === "recent"
                      ? "Recent"
                      : "All Notes"}
                  </h1>
                  <span className="notes-count">
                    {filteredNotes.length} notes
                  </span>
                </div>
              </div>
              <button className="new-note-btn">
                <Plus className="btn-icon" />
                New Note
              </button>
            </div>

            {/* Search and Filters */}
            <div className="search-filters">
              <div className="search-container">
                <Search className="search-icon" />
                <input
                  type="text"
                  placeholder="Search notes, tags, or content..."
                  className="search-input"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="filters-container">
                <div className="view-toggle">
                  <button
                    className={`view-btn ${
                      viewMode === "list" ? "view-btn-active" : ""
                    }`}
                    onClick={() => setViewMode("list")}
                  >
                    <List className="view-icon" />
                  </button>
                  <button
                    className={`view-btn ${
                      viewMode === "grid" ? "view-btn-active" : ""
                    }`}
                    onClick={() => setViewMode("grid")}
                  >
                    <Grid className="view-icon" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="main-content">
          {filteredNotes.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                <Search className="search-empty-icon" />
              </div>
              <h3 className="empty-title">No notes found</h3>
              <p className="empty-text">
                Try adjusting your search or create a new note
              </p>
            </div>
          ) : (
            <div className={viewMode === "grid" ? "notes-grid" : "notes-list"}>
              {filteredNotes.map((note) => (
                <NoteCard
                  key={note.id}
                  note={note}
                  isGrid={viewMode === "grid"}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );

  const DetailView = () => (
    <div className="app-layout">
      <Sidebar />
      <div className="main-area">
        {/* Header */}
        <header className="detail-header">
          <div className="detail-header-content">
            <button onClick={() => setCurrentView("list")} className="back-btn">
              <ArrowLeft className="back-icon" />
              Back to Notes
            </button>

            <div className="detail-actions">
              <button className="action-btn">
                <Share2 className="action-icon" />
              </button>
              <button className="action-btn">
                <Star
                  className={`action-icon ${
                    selectedNote?.isFavorite ? "favorite-active" : ""
                  }`}
                />
              </button>
              <button className="action-btn">
                <MoreVertical className="action-icon" />
              </button>
              <button className="edit-btn">
                <Edit3 className="btn-icon" />
                Edit
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="detail-content">
          <div className="note-detail-card">
            {/* Note Header */}
            <div className="detail-note-header">
              <div className="detail-title-section">
                <div
                  className="detail-color-indicator"
                  style={{ backgroundColor: selectedNote?.color }}
                ></div>
                <div className="detail-title-content">
                  <h1 className="detail-title">{selectedNote?.title}</h1>
                  <div className="detail-meta">
                    <span className="meta-item">
                      <Calendar className="meta-icon" />
                      Created{" "}
                      {new Date(selectedNote?.createdAt).toLocaleDateString()}
                    </span>
                    <span className="meta-item">
                      <Clock className="meta-icon" />
                      Updated{" "}
                      {new Date(selectedNote?.updatedAt).toLocaleDateString()}
                    </span>
                    <span className="detail-category">
                      {selectedNote?.category}
                    </span>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="detail-tags">
                {selectedNote?.tags.map((tag) => (
                  <span key={tag} className="detail-tag">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Note Content */}
            <div className="detail-note-content">
              <div className="note-text">
                <p className="detail-text">{selectedNote?.content}</p>
              </div>
            </div>
          </div>

          {/* Related Notes */}
          <div className="related-section">
            <h3 className="related-title">Related Notes</h3>
            <div className="related-grid">
              {sampleNotes
                .filter(
                  (note) =>
                    note.id !== selectedNote?.id &&
                    note.category === selectedNote?.category
                )
                .slice(0, 4)
                .map((note) => (
                  <div
                    key={note.id}
                    className="related-note"
                    onClick={() => setSelectedNote(note)}
                  >
                    <h4 className="related-note-title">{note.title}</h4>
                    <p className="related-note-excerpt">{note.content}</p>
                  </div>
                ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );

  return (
    <>
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      {currentView === "list" ? <ListView /> : <DetailView />}
    </>
  );
};

export default NotesApp;
