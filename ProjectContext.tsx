import React, { createContext, useContext, useState, useEffect } from 'react';

interface ProjectData {
  projectName: string;
  projectDescription: string;
}

interface ProjectContextType {
  project: ProjectData;
  setProject: (data: ProjectData) => void;
  isIdeaDefined: boolean;
  clearProject: () => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const ProjectProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [project, setProjectState] = useState<ProjectData>(() => {
    const saved = localStorage.getItem('entrepreneurship_project');
    return saved ? JSON.parse(saved) : { projectName: '', projectDescription: '' };
  });

  const setProject = (data: ProjectData) => {
    setProjectState(data);
    localStorage.setItem('entrepreneurship_project', JSON.stringify(data));
  };

  const clearProject = () => {
    const empty = { projectName: '', projectDescription: '' };
    setProjectState(empty);
    localStorage.removeItem('entrepreneurship_project');
  };

  const isIdeaDefined = project.projectName.trim().length > 0 && project.projectDescription.trim().length > 0;

  return (
    <ProjectContext.Provider value={{ project, setProject, isIdeaDefined, clearProject }}>
      {children}
    </ProjectContext.Provider>
  );
};

export const useProject = () => {
  const context = useContext(ProjectContext);
  if (context === undefined) {
    throw new Error('useProject must be used within a ProjectProvider');
  }
  return context;
};
