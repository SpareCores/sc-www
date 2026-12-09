import { DialogRef } from "@angular/cdk/dialog";
import { isPlatformBrowser, NgTemplateOutlet } from "@angular/common";
import {
  Component,
  DestroyRef,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  Output,
  PLATFORM_ID,
  signal,
  TemplateRef,
  ViewChild,
} from "@angular/core";
import { HttpErrorResponse } from "@angular/common/http";
import { Subscription } from "rxjs";
import { Button } from "../button/button";
import { HeaderAnchor } from "../header-anchor/header-anchor";
import { Modal } from "../modals/modal/modal";
import { TruncatedTitle } from "../truncated-title/truncated-title";
import { LshwData, HardwareTreeNode } from "../../services/lshw-data";
import { ModalDialog } from "../../services/modal-dialog";

@Component({
  selector: "sc-server-lshw",
  imports: [Button, HeaderAnchor, Modal, NgTemplateOutlet, TruncatedTitle],
  templateUrl: "./server-lshw.html",
})
export class ServerLshw implements OnChanges {
  @Input() vendorId = "";
  @Input() apiReference = "";
  @Input() anchored = false;
  @Output() treeExists = new EventEmitter<boolean>();

  private lshwData = inject(LshwData);
  private modalDialog = inject(ModalDialog);
  private platformId = inject(PLATFORM_ID);
  private destroyRef = inject(DestroyRef);

  tree = signal<HardwareTreeNode | null>(null);
  isLoading = signal(true);
  hasError = signal(false);

  @ViewChild("lshwModalTemplate")
  private lshwModalTemplate?: TemplateRef<unknown>;

  private dialogRef: DialogRef | null = null;
  private requestSub?: Subscription;

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.requestSub?.unsubscribe();
      this.dialogRef?.close();
    });
  }

  ngOnChanges(): void {
    this.requestSub?.unsubscribe();
    this.tree.set(null);
    this.hasError.set(false);

    if (!this.vendorId || !this.apiReference) {
      this.isLoading.set(false);
      this.treeExists.emit(false);
      return;
    }

    this.isLoading.set(true);
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.requestSub = this.lshwData
      .getTree(this.vendorId, this.apiReference)
      .subscribe({
        next: (tree) => {
          this.tree.set(tree);
          this.isLoading.set(false);
          this.treeExists.emit(true);
        },
        error: (error: unknown) => {
          console.warn("[lshw] Failed to load hardware data", error);
          this.hasError.set(true);
          this.isLoading.set(false);
          this.treeExists.emit(
            !(error instanceof HttpErrorResponse && error.status === 404),
          );
        },
      });
  }

  openLshwModal(): void {
    if (this.dialogRef || !this.tree() || !this.lshwModalTemplate) {
      return;
    }

    const dialogRef = this.modalDialog.open(this.lshwModalTemplate);
    dialogRef.closed.subscribe(() => {
      this.dialogRef = null;
    });
    this.dialogRef = dialogRef;
  }
}
