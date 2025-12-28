import React from "react";
import { useForm } from "react-hook-form";

export default function SendParcel() {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm();
  const handleParcel = (data) => {
    console.log(data);
  };
  return (
    <div className="rounded-2xl bg-white w-full p-8 my-10">
      <div>
        <h1 className="text-2xl font-bold">Send A Parcel</h1>
        <p>Enter youyr parcel details</p>
      </div>
      <div className="border-t border-gray-300 border-neutral mb-10 mt-4 "></div>
      <div>
        <div>
          <form onSubmit={handleSubmit(handleParcel)}>
            <div className="flex gap-5">
              <label className="label">
                <input
                  type="radio"
                  value="document"
                  className="radio"
                  defaultChecked
                  {...register("parcelType")}
                />
                Document
              </label>
              <label className="label">
                <input
                  type="radio"
                  value="non-document"
                  className="radio"
                  {...register("parcelType")}
                />
                non-document
              </label>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
              <fieldset className="fieldset">
                <label htmlFor="" className="label">
                  Parcel Name{" "}
                </label>
                <input
                  type="text"
                  className="input w-full"
                  {...register("parcel-name", { required: true, minLength: 6 })}
                />
              </fieldset>
              <fieldset className="fieldset">
                <label htmlFor="" className="label">
                  Parcel weight
                </label>
                <input
                  type="number"
                  className="input w-full"
                  {...register("parcel-weight", { required: true })}
                />
              </fieldset>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
              <div>
                <h1>Sender Details</h1>
              <fieldset className="fieldset">
                {/* sender name */}
                <label className="label"> Sender Name</label>
                <input
                  type="text"
                  className="input w-full"
                  {...register("senderName", { required: true })}
                />
                {errors.senderName?.type == "required" && (
                  <p className="text-red-600 font-bold">
                    this field is required
                  </p>
                )}
                {/* sender address */}
                <label className="label"> Sender Address</label>
                <input
                  type="text"
                  className="input w-full "
                  {...register("senderAddress", { required: true })}
                />
                {errors.senderAddress?.type == "required" && (
                  <p className="text-red-600 font-bold">
                    this field is required
                  </p>
                )}
                {/* sender phone number */}
                <label className="label"> Sender Phone No</label>
                <input
                  type="number"
                  className="input w-full "
                  {...register("senderPhn", { required: true })}
                />
                {errors.senderPhn?.type == "required" && (
                  <p className="text-red-600 font-bold">
                    this field is required
                  </p>
                )}
                {/* sender district */}
                <label className="label"> Sender District</label>
                <input
                  type="text"
                  className="input w-full "
                  {...register("senderDistrict", { required: true })}
                />
                {errors.senderDistrict?.type == "required" && (
                  <p className="text-red-600 font-bold">
                    this field is required
                  </p>
                )}
              </fieldset>
              </div>
              <div>
                <h1>Receiver Details</h1>
              <fieldset className="fieldset">
                {/* sender name */}
                <label className="label"> receiver Name</label>
                <input
                  type="text"
                  className="input w-full"
                  {...register("receiverName", { required: true })}
                />
                {errors.senderName?.type == "required" && (
                  <p className="text-red-600 font-bold">
                    this field is required
                  </p>
                )}
                {/* sender address */}
                <label className="label"> receiver Address</label>
                <input
                  type="text"
                  className="input w-full "
                  {...register("receiverAddress", { required: true })}
                />
                {errors.senderAddress?.type == "required" && (
                  <p className="text-red-600 font-bold">
                    this field is required
                  </p>
                )}
                {/* sender phone number */}
                <label className="label"> receiver Phone No</label>
                <input
                  type="number"
                  className="input w-full "
                  {...register("receiverPhn", { required: true })}
                />
                {errors.senderPhn?.type == "required" && (
                  <p className="text-red-600 font-bold">
                    this field is required
                  </p>
                )}
                {/* sender district */}
                <label className="label"> receiver District</label>
                <input
                  type="text"
                  className="input w-full "
                  {...register("receiverDistrict", { required: true })}
                />
                {errors.senderDistrict?.type == "required" && (
                  <p className="text-red-600 font-bold">
                    this field is required
                  </p>
                )}
              </fieldset>
              </div>
            </div>
            <div className="my-4">
              <button type="submit" className="btn bg-primary border-none">
                
                submit
              </button>
            </div>
          </form>
          <div className="validator-hint hidden">search city</div>
        </div>
      </div>
    </div>
  );
}
