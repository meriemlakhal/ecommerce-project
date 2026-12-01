
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-product-edit',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './product-edit.html',
  styleUrl: './product-edit.css',
})
export class ProductEdit implements OnInit {

  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);

  productId = 0;
  loaded = signal(false);

  // Form model
  productForm = this.fb.nonNullable.group({
    name: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0.01)]],
    description: ['']
  });

  // Load existing product
  ngOnInit(): void {

    this.productId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    console.log('Product ID:', this.productId);

    this.productService.getProductById(this.productId).subscribe({
      next: product => {
        console.log('Product loaded:', product);

        this.productForm.patchValue(product);
        this.loaded.set(true);
      },
      error: err => {
        console.error('Error loading product:', err);
      }
    });
  }

  // Submit form
  onSubmit(): void {

    console.log('Update button clicked!');
    console.log('Product ID:', this.productId);
    console.log('Form values:', this.productForm.getRawValue());
    console.log('Form valid:', this.productForm.valid);

    if (this.productForm.valid) {

      this.productService.updateProduct(
        this.productId,
        this.productForm.getRawValue()
      ).subscribe({
        next: (response) => {
          console.log('Product updated successfully:', response);

          this.router.navigate(['/products']);
        },
        error: (err) => {
          console.error('Error updating product:', err);
        }
      });

    } else {
      console.log('Form is invalid. Cannot update product.');
    }
  }
}
