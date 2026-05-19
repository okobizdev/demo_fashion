"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  SheetTitle,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from "@/components/ui/sheet";
// import { useToast } from "@/components/ui/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { FileUp, MoreHorizontal, Paperclip } from "lucide-react";
import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { deleteBrandAction, updateFormAction } from "./actions";
import { TBrand } from "@/types/shared";
import { confirmation } from "@/components/modals/confirm-modal";
import { brandFormSchema } from "./form-schema";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Upload, UploadFile } from "antd";
import { fileUrlGenerator, humanFileSize, makeFormData } from "@/utils/helpers";
import { InboxOutlined, UploadOutlined } from "@ant-design/icons";
import Image from "next/image";
import Swal from "sweetalert2";
import Dragger from "antd/es/upload/Dragger";

interface Props {
  brand: TBrand;
}

export const BrandDetailsSheet: React.FC<Props> = ({ brand }) => {
  // const { toast } = useToast();

  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [updating, setUpdating] = React.useState(false);
  const [deleting, setDeleting] = React.useState(false);
  const [fileList, setFileList] = React.useState<UploadFile<any>[]>([
    {
      uid: "-1",
      name: String(brand.image).split("/").pop() || "",
      status: "done",
      url: fileUrlGenerator(brand.image || ""),
    },
  ]);
  const [selectedImageUrl, setSelectedImageUrl] = React.useState(
    fileUrlGenerator(brand.image || "")
  );

  const handleFileChange = ({ fileList }: any) => {
    setFileList(fileList);

    const rawFiles = fileList
      .map((file: any) => file.originFileObj)
      .filter(Boolean);

    // Sync with react-hook-form
    form.setValue("image", rawFiles);
  };

  // console.log(brand, "brand from colum detail");
  const form = useForm<z.infer<typeof brandFormSchema>>({
    resolver: zodResolver(brandFormSchema),
    defaultValues: {
      name: brand.name,
      image: [],
    },
  });

  const onSubmitUpdate = async (values: z.infer<typeof brandFormSchema>) => {
    setUpdating(true);
    const data = await makeFormData(values);
    try {
      await updateFormAction(String(brand._id), data);
      Swal.fire({
        icon: "success",
        title: "Brand updated successfully",
        timer: 2000,
        timerProgressBar: true,
        showConfirmButton: false,
      });
      setSheetOpen(false);
    } catch (error: any) {
      Swal.fire({
        icon: "error",
        title: "Failed to update brand",
        text: error.message || "Something went wrong",
        confirmButtonColor: "#d33",
      });
    } finally {
      setUpdating(false);
    }
  };

  const handleDeleteClick = async () => {
    if (await confirmation("Are you sure you want to delete this brand?")) {
      setDeleting(true);
      const deleted = await deleteBrandAction(String(brand._id));
      if (deleted) {
        Swal.fire({
          icon: "success",
          title: "Brand updated successfully",
          timer: 2000,
          timerProgressBar: true,
          showConfirmButton: false,
        });
        setSheetOpen(false);
      }
    }
    setDeleting(false);
  };

  return (
    <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <span className="sr-only">Open menu</span>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </SheetTrigger>
      <SheetContent
        className="sm:max-w-[750px] overflow-y-auto"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <SheetHeader>
          <SheetTitle>Brand Details</SheetTitle>
        </SheetHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmitUpdate)} className="">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Brand Title <b className="text-red-500">*</b>
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="Enter brand name" {...field} />
                  </FormControl>
                  <FormDescription className="text-red-400 text-xs min-h-4">
                    {form.formState.errors.name?.message}
                  </FormDescription>
                </FormItem>
              )}
            />

            <div className="">
              <FormField
                control={form.control}
                name="image"
                render={({ field }) => (
                  <div>
                    <FormLabel>
                      Image <b className="text-red-500">*</b>
                    </FormLabel>
                    <Dragger
                      listType="picture-card"
                      beforeUpload={() => false}
                      fileList={fileList}
                      onChange={handleFileChange}
                    >
                      <p className="ant-upload-drag-icon">
                        <InboxOutlined />
                      </p>
                      <p className="ant-upload-text">
                        Click or drag file to this area to upload
                      </p>
                      <p className="ant-upload-hint">
                        Support for a single or bulk upload.
                      </p>
                    </Dragger>
                    {/* <Upload
                      listType="picture-card"
                      beforeUpload={() => false}
                      fileList={fileList}
                      onChange={handleFileChange}
                    >
                      <div>
                        <UploadOutlined />
                        <div style={{ marginTop: 8 }}>Upload</div>
                      </div>
                    </Upload> */}
                  </div>
                )}
              />

              <div className="mt-4">
                {form.getValues("image") &&
                  form.getValues("image").length > 0 &&
                  form.getValues("image").map((file, i) => (
                    <div className="border-dashed border-2 rounded-lg p-2 px-3">
                      <div
                        key={i}
                        className="flex flex-col gap-2 text-xs text-gray-500 justify-center h-full"
                      >
                        <div className="flex items-center gap-2">
                          <Paperclip className="h-4 w-4 stroke-current" />
                          <span>{file.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FileUp className="h-4 w-4 stroke-current" />
                          <span>{humanFileSize(file.size)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>

              <div className="text-red-400 text-xs min-h-4">
                {form.formState.errors.image?.message}
              </div>
            </div>

            {selectedImageUrl ? (
              <div
                style={{ position: "relative", width: "50%", height: "100px" }}
              >
                <Image
                  src={selectedImageUrl}
                  alt={brand.name || ""}
                  className="rounded-md"
                  fill
                  style={{ objectFit: "contain" }}
                />
              </div>
            ) : (
              <p>No Image</p>
            )}

            <div className="mt-10 flex gap-2">
              <Button type="submit" variant="default" loading={updating}>
                Update
              </Button>
              <Button
                type="button"
                variant="destructive"
                onClick={handleDeleteClick}
                loading={deleting}
              >
                Delete
              </Button>
            </div>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
};
