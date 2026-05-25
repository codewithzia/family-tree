export interface Member {
  id: string;
  name: string;
  dob: string;
  gender: 'male' | 'female';
  description: string;
  ownerId: string;
  isPublic: boolean;
}

export interface Union {
  id: string;
  spouse1Id: string;
  spouse2Id: string;
  marriageDate: string | null;
  divorceDate: string | null;
  ownerId: string;
  isPublic: boolean;
}

export interface ChildLink {
  id: string;
  unionId: string;
  childId: string;
  ownerId: string;
}

// Graph visualization structures
export interface GraphNode {
  type: 'member' | 'union';
  id: string;
  data: Member | Union;
  position: { x: number; y: number };
  layer: number; // For layered layout: negative = ancestors, positive = descendants
}

export interface GraphEdge {
  from: string;
  to: string;
  type: 'spouse' | 'parent' | 'child';
}

export interface FamilyGraph {
  nodes: GraphNode[];
  edges: GraphEdge[];
  focusedMemberId: string;
}

// Traversal result structures
export interface AncestorPath {
  member: Member;
  union: Union | null; // The union that produced this member
  otherParent: Member | null; // The other parent in that union
}

export interface DescendantBranch {
  union: Union;
  spouse: Member;
  children: Member[];
}
