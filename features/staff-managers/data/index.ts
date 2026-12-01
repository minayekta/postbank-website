import unitsJson from "./units.json";
import departmentManagersJson from "./department-managers.json";

export type Manager = {
  name: string;
  role: string;
  image?: string;
  phone?: string;
  fax?: string;
  address?: string;
  email?: string;
  resumeUrl?: string;
  description?: string;
};
export type Department = { name: string; slug: string; legacyUrl?: string };
export type UnitGroup = { title: string; departments: Department[] };
export type DepartmentContent = { description?: string; managers: Manager[] };

export const unitGroups = unitsJson as UnitGroup[];
const departmentManagers = departmentManagersJson as Record<string, DepartmentContent>;

export function findDepartment(slug: string) {
  for (const group of unitGroups) {
    const department = group.departments.find((item) => item.slug === slug);
    if (department) return { ...department, groupTitle: group.title };
  }
  return undefined;
}

export function getDepartmentContent(slug: string): DepartmentContent {
  return departmentManagers[slug] ?? { managers: [] };
}
