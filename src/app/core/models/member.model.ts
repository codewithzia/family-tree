export interface Member {
  id: string;
  name: string;
  dob: string;
  gender: 'male' | 'female';
  description: string;
  fatherId: string | null;
  motherId: string | null;
  ownerId: string;
  isPublic: boolean;
}

export interface TreeNode {
  member: Member;
  father: TreeNode | null;
  mother: TreeNode | null;
  children: TreeNode[];
}
