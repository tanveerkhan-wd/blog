import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { FormControl, FormGroup, Validators, FormsModule, ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { NotifyService } from '../../../shared/services/notify.service';
import { LoaderService } from '../../../shared/services/loader.service';
import { OwnerDetailsService } from '../../services/owner-details.service';

@Component({
  selector: 'app-owner-details',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './owner-details.component.html',
  styleUrl: './owner-details.component.scss'
})
export class OwnerDetailsComponent {
  modalRef?: BsModalRef;
  loading: boolean = false;
  profileImage: string = '/assets/images/upload_btn.png';
  maxImageSize: number = 1048576; // 1 MB
  isImageSizeExceeded: string = 'null';
  ownerDetails: any = {};

  constructor
  (
    public bsModalRef: BsModalRef,
    private router:Router,
    private notify:NotifyService,
    private loaderService:LoaderService,
    private ods:OwnerDetailsService
  ) {
  }

  ngOnInit(): void {
    this.loaderService.show();
    this.ods.get().subscribe({
      next: (response) => {
        this.ownerDetails = response;
      },
      error: (error) => {
        console.log('error', error);
        this.notify.showError('Error while fetching owner details');
        this.onClose();
      },
      complete: () => {
        this.loaderService.hide();
      }
    });
  }

  ownerDetailsForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.maxLength(200)]),
    image: new FormControl(''),
    bio: new FormControl('', [Validators.required]),
    instagram: new FormControl('', [Validators.required, Validators.maxLength(200)]),
    linkdin: new FormControl('', [Validators.required, Validators.maxLength(200)]),
  })

  submitOwnerDetailsForm() {
    if (this.ownerDetailsForm.valid) {
      this.loading = true;
      this.loaderService.show();
      let data = this.ownerDetailsForm.value;
      this.ods.update(data).subscribe({
        next: (response) => {
          console.log('response', response);
        },
        error: (error) => {
          console.log('error', error);
          this.notify.showError('Error while saving owner details');
          this.onClose();
        },
        complete: () => {
          console.log('complete');
          this.notify.showSuccess('Owner details saved successfully');
          this.onClose();
        }
      });
    } else {
      this.notify.showError('Please fill all the fields');
      this.onClose();
    }
  }

  onFileChange(event: any) {
    if (event.target.files && event.target.files.length) {
      const file: File = event.target.files[0];
      const fileSize: number = file.size;
      if (fileSize > this.maxImageSize) {
        this.ownerDetailsForm.controls['image'].setErrors({ 'imageSize': { actualSize: fileSize, maxSize: this.maxImageSize } });
        this.profileImage = '/assets/images/upload_btn.png';
        return;
      }
      if (file) {
        const reader: FileReader = new FileReader();
        reader.onload = (e: any) => {
          this.profileImage = e.target.result;
        };
        reader.readAsDataURL(file);
      }
    }
  }

  onClose() {
    this.loading = false;
    this.loaderService.hide();
    this.bsModalRef.hide();
  }
}
