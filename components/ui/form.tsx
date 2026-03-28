"use client";

import * as React from "react";
import {\n  Controller,\n  ControllerRenderProps,\n  FieldPath,\n  FieldValues,\n  Control,\n  useFormContext,\n  Path,\n  FormProvider,\n} from "react-hook-form";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";

interface FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> {
  name?: TName;
}

const FormFieldContext = React.createContext<FormFieldContextValue>(
  {} as FormFieldContextValue,
);

interface FormItemContextValue {
  id: string;
}

const FormItemContext = React.createContext<FormItemContextValue>(
  {} as FormItemContextValue,
);

const useFormField = <TFieldValues extends FieldValues = FieldValues>() => {
  const fieldContext = React.useContext(FormFieldContext);
  const itemContext = React.useContext(FormItemContext);
  const { getFieldState, formState } = useFormContext<TFieldValues>();

  const fieldState = fieldContext.name\n    ? getFieldState(fieldContext.name as Path<TFieldValues>, formState)\n    : {\n        invalid: false,\n        isDirty: false,\n        isTouched: false,\n        error: undefined,\n        isValidating: false,\n        isValid: true,\n      };

  return {
    ...fieldContext,
    ...itemContext,
    fieldState,
  };
};

const useFormItem = () => {
  const formItemContext = React.useContext(FormItemContext);
  const fieldContext = useFormField();

  if (!formItemContext.id) {
    throw new Error("useFormItem must be used within FormItem");
  }

  return { ...fieldContext, ...formItemContext };
};

interface FormItemProps extends React.HTMLAttributes<HTMLDivElement> {}

const FormItem = React.forwardRef<HTMLDivElement, FormItemProps>(
  ({ className, ...props }, ref) => {
    const id = React.useId();

    return (
      <FormItemContext.Provider value={{ id }}>
        <div ref={ref} className={cn("space-y-2", className)} {...props} />
      </FormItemContext.Provider>
    );
  },
);
FormItem.displayName = "FormItem";

const FormLabel = React.forwardRef<
  React.ElementRef<typeof Label>,
  React.ComponentProps<typeof Label>
>(({ className, children, ...props }, ref) => {
  const { error, id } = useFormItem();

  return (
    <Label
      ref={ref}
      htmlFor={id}
      className={cn(error && "text-destructive", className)}
      {...props}
    >
      {children}
    </Label>
  );
});
FormLabel.displayName = "FormLabel";

const FormControl = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => {
  const { error, id } = useFormItem();

  return (
    <input
      id={id}
      ref={ref}
      aria-invalid={!!error}
      className={cn(
        "flex h-10 w-full rounded-md border border-input px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
});
FormControl.displayName = "FormControl";

const FormMessage = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, children, ...props }, ref) => {
  const { error } = useFormItem();

  if (!error && !children) return null;

  return (
    <p
      ref={ref}
      className={cn("text-sm text-destructive", className)}
      {...props}
    >
      {error || children}
    </p>
  );
});
FormMessage.displayName = "FormMessage";

const FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  control,
  ...props
}: {
  control: Control<TFieldValues>;
  name: TName;
  render: (methods: {
    field: ControllerRenderProps<TFieldValues, TName>;
  }) => React.ReactNode;
}) => {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller
        name={props.name}
        control={control}
        render={({ field, fieldState }) => props.render({ field })}
      />
    </FormFieldContext.Provider>
  );
};

const Form = FormProvider;

export {
  useFormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormField,
  Form,
};
