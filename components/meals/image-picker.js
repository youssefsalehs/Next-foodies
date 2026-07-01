'use client';
import React, { useRef, useState } from 'react';
import styles from './image-picker.module.css';
import Image from 'next/image';
export default function ImagePicker({ label, name }) {
  const imageInput = useRef();
  const [pickedImg, setPickedImg] = useState(null);
  function handlePick() {
    imageInput.current.click();
  }
  function handleImageChange(e) {
    const file = e.target.files[0];
    if (!file) {
      setPickedImg(null);
      return;
    }
    const fileReader = new FileReader();
    fileReader.onload = () => setPickedImg(fileReader.result);

    fileReader.readAsDataURL(file);
  }
  return (
    <div className={styles.picker}>
      <label htmlFor={name}>{label}</label>
      <div className={styles.controls}>
        <div className={styles.preview}>
          {!pickedImg && <p> no picked image</p>}
          {pickedImg && (
            <Image src={pickedImg} alt='the image selected by user.' fill />
          )}
        </div>
        <input
          type='file'
          name={name}
          className={styles.input}
          id={name}
          accept='image/png , image/jpeg'
          ref={imageInput}
          onChange={handleImageChange}
        />
        <button type='button' onClick={handlePick} className={styles.button}>
          Pick an image
        </button>
      </div>
    </div>
  );
}
