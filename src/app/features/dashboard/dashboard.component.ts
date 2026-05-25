import { Component, inject, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription, combineLatest } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';
import { Member, Union, FamilyGraph } from '../../core/models/union.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit, OnDestroy {
  private authService = inject(AuthService);
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private sub?: Subscription;

  members = signal<Member[]>([]);
  unions = signal<Union[]>([]);
  childLinks = signal<any[]>([]);
  graph = signal<FamilyGraph | null>(null);
  focusedMemberId = signal<string | null>(null);
  
  showModal = signal(false);
  modalMode = signal<'member' | 'union' | 'child'>('member');
  targetMemberId = signal<string | null>(null);
  targetUnionId = signal<string | null>(null);
  shareLink = signal<string | null>(null);

  memberForm = this.fb.nonNullable.group({
    name: ['', Validators.required],
    dob: [''],
    gender: ['male' as 'male' | 'female'],
    description: [''],
  });

  unionForm = this.fb.nonNullable.group({
    spouseId: ['', Validators.required],
    marriageDate: [''],
  });

  ngOnInit() {
    const user = this.authService.currentUser;
    if (!user) return;

  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }



  openAddMemberModal() {
    this.modalMode.set('member');
    this.targetMemberId.set(null);
    this.targetUnionId.set(null);
    this.memberForm.reset({ gender: 'male' });
    this.showModal.set(true);
  }

  openAddUnionModal(memberId: string) {
    this.modalMode.set('union');
    this.targetMemberId.set(memberId);
    this.targetUnionId.set(null);
    this.unionForm.reset();
    this.showModal.set(true);
  }

  openAddChildModal(unionId: string) {
    this.modalMode.set('child');
    this.targetMemberId.set(null);
    this.targetUnionId.set(unionId);
    this.memberForm.reset({ gender: 'male' });
    this.showModal.set(true);
  }

  closeModal() {
    this.showModal.set(false);
  }

  async saveMember() {
    if (this.memberForm.invalid) return;
    const user = this.authService.currentUser;
    if (!user) return;

    const { name, dob, gender, description } = this.memberForm.getRawValue();
    const newMember: Omit<Member, 'id'> = {
      name,
      dob: dob || '',
      gender,
      description: description || '',
      ownerId: user.uid,
      isPublic: true,
    };
    this.closeModal();
  }

  async saveUnion() {
    if (this.unionForm.invalid) return;
    const user = this.authService.currentUser;
    if (!user) return;

    const { spouseId, marriageDate } = this.unionForm.getRawValue();
    const memberId = this.targetMemberId();
    if (!memberId) return;

    const newUnion: Omit<Union, 'id'> = {
      spouse1Id: memberId,
      spouse2Id: spouseId,
      marriageDate: marriageDate || null,
      divorceDate: null,
      ownerId: user.uid,
      isPublic: true,
    };

    this.closeModal();
  }

  generateShareLink() {
    const user = this.authService.currentUser;
    if (!user) return;
    const link = `${window.location.origin}/view/${user.uid}`;
    this.shareLink.set(link);
  }

  async logout() {
    await this.authService.signOut();
    this.router.navigate(['/login']);
  }

  get availableSpouses() {
    const currentId = this.targetMemberId();
    return this.members().filter((m) => m.id !== currentId);
  }
}
