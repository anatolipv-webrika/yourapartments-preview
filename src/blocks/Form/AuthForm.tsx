'use client'
import type { FormFieldBlock, Form as FormType } from '@payloadcms/plugin-form-builder/types'

import { useRouter } from 'next/navigation'
import React, { useCallback, useEffect, useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import RichText from '@/components/RichText'
import { Button, buttonVariants } from '@/components/ui/button'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

import { fields } from './fields'
import GlobalLoader from '@/components/Custom/GlobalLoader'
import { authClient } from 'lib/auth-client'
import { useAppDispatch } from '@/hooks/redux-hooks'
import { setUser } from '@/store/features/root'
import { GenericImage } from '@/components/Generic'
import Link from 'next/link'

type ExtendedFormType = FormFieldBlock & {
  id: string
  name: string
  label: string
  width: number
  defaultValue: string
  required: boolean
}

export type FormBlockType = {
  blockName?: string
  blockType?: 'formBlock'
  enableIntro: boolean
  form: FormType
  introContent?: SerializedEditorState
  wrapperClassName?: string
  inputWrapperClassName?: string
  buttonClassName?: string
  includeAnchor?: boolean
}

export const AuthForm: React.FC<
  {
    id?: string
  } & FormBlockType
> = (props) => {
  const {
    enableIntro,
    wrapperClassName,
    inputWrapperClassName,
    form: formFromProps,
    form: { id: formID, confirmationType, redirect, submitButtonLabel } = {},
    introContent,
  } = props

  const dispatch = useAppDispatch()

  const [authProvided, setAuthProvided] = useState<'login' | 'register'>('login')
  const [emailVarificationStep, setEmailVarificationStep] = useState(false)
  const [isSended, setIsSended] = useState(false)

  const includeAnchor = props.includeAnchor ?? true

  const formMethods = useForm({
    defaultValues: formFromProps.fields,
  })
  const {
    control,
    formState: { errors },
    handleSubmit,
    register,
  } = formMethods

  const [isLoading, setIsLoading] = useState(false)
  const [hasSubmitted, setHasSubmitted] = useState<boolean>()
  const [error, setError] = useState<{ message: string; status?: number } | undefined>()
  const router = useRouter()

  //TODO error message don't appear on mobile

  const handleSocialLogin = async (provider: string) => {
    const { error } = await authClient.signIn.social(
      {
        provider: provider,
      },
      {
        onRequest: () => {
          console.log('Social login...')
          setIsLoading(true)
          setError(undefined)
        },
        onSuccess: ({ data }) => {
          console.log(data, 'data')
          setIsLoading(false)
          // router.push('/dashboard')
        },
        onError: ({ error }) => {
          console.error(error, 'error LOGIN')
          setIsLoading(false)
          setError({
            message: error.message,
            status: error.status,
          })
        },
      },
    )

    if (error) {
      console.log(error, 'error')
      setError({
        message: error.message ?? 'Something went wrong',
        status: error.status,
      })
      console.error('Signup failed:', error)
    }

    setIsLoading(false)
  }

  const handleLogin = async (email: string, password: string) => {
    const { data, error } = await authClient.signIn.email(
      {
        email,
        password,
      },
      {
        onRequest: () => {
          console.log('LOGIN...')
          setIsLoading(true)
          setError(undefined)
        },
        onSuccess: ({ data }) => {
          console.log(data, 'data')
          setIsLoading(false)
          // router.push('/dashboard')
        },
        onError: ({ error }) => {
          console.error(error, 'error LOGIN')
          if (error.status === 403) {
            setEmailVarificationStep(true)
          }
          setIsLoading(false)
          setError({
            message: error.message,
            status: error.status,
          })
        },
      },
    )

    if (error) {
      // in case you want to also handle the returned error object
      console.log(error, 'error')
      setError({
        message: error.message ?? 'Something went wrong',
        status: error.status,
      })
      console.error('Signup failed:', error)
    }

    return data
  }

  const handleRegister = async (email: string, password: string, name: string) => {
    console.log('...REGISTER')
    const { data, error } = await authClient.signUp.email(
      {
        email: email,
        password: password,
        name: name,
      },
      {
        onRequest: () => {
          setIsLoading(true)
          setError(undefined)
        },
        onSuccess: () => {
          setIsLoading(false)
        },
        onError: ({ error }) => {
          setIsLoading(false)
          setError({
            message: error.message,
            status: error.status,
          })
        },
      },
    )

    if (error) {
      console.log(error, 'error')
      setError({
        message: error.message ?? 'Something went wrong',
        status: error.status,
      })
    }

    return data
  }

  const handleResend = async () => {
    const formValues = formMethods.getValues()
    setIsLoading(true)

    const email =
      'email' in formValues
        ? formValues.email
        : formValues.find((field) => field.blockName === 'email')
    await authClient.sendVerificationEmail(
      {
        email: email as string,
        callbackURL: '/account',
      },
      {
        onRequest: () => {
          setIsLoading(true)
          setError(undefined)
        },
        onSuccess: () => {
          setIsLoading(false)
          setIsSended(true)
        },
        onError: ({ error }) => {
          setIsLoading(false)
          setError({
            message: error.message,
            status: error.status,
          })
        },
      },
    )
  }

  const onSubmit = useCallback(
    (data: FormFieldBlock[]) => {
      const submitForm = async () => {
        setError(undefined)

        const resourceData = { ...data } as unknown as Record<string, string>

        if (authProvided === 'login') {
          const email = resourceData?.['email']
          const password = resourceData?.['password']

          const response = await handleLogin(email as string, password as string)
          if (!response?.user) return
          const { createdAt, updatedAt, ...user } = response?.user
          if (!createdAt) {
            console.log(createdAt, updatedAt)
          }
          dispatch(setUser(user))
          router.push('/account') //TODO that should come from the cms
        } else {
          const name = resourceData?.['fullName']
          const email = resourceData?.['email']
          const password = resourceData?.['password']

          const response = await handleRegister(email as string, password as string, name as string)
          if (!response?.user) return
          setEmailVarificationStep(true)
        }
      }

      void submitForm()
    },
    [router, formID, redirect, confirmationType, authProvided, dispatch],
  )

  useEffect(() => {
    setError(undefined)
    setHasSubmitted(false)
    setIsLoading(false)
    formMethods.reset()
  }, [authProvided])

  let mainTitle = props?.form?.title
  if (authProvided === 'login') mainTitle = 'Log In'

  return (
    <div
      className={`${wrapperClassName ? wrapperClassName : 'content_wrapper w-full py-[40px] xl:py-[80px] relative'} ${
        includeAnchor ? 'REF_FORM' : ''
      }`}
    >
      {enableIntro && introContent && !hasSubmitted && (
        <RichText className="mb-8 lg:mb-12" data={introContent} enableGutter={false} />
      )}
      <div
        className={`${wrapperClassName ? '' : `p-6 border border-border rounded-[0.8rem] bg-[#e2ddd1] w-full ${!emailVarificationStep && 'xl:p-12'}`} `}
      >
        {emailVarificationStep ? (
          <div className="flex-col items-end hidden xl:flex bg-primaryCream max-w-[540px] rounded-[20px] py-6">
            <p className="font-canela-medium text-[48px] leading-[56px] text-primaryText w-full text-left mb-4">
              Almost There!
            </p>
            <p className="font-calibre-regular text-[20px] leading-[32px] text-primaryText mb-4">
              Thanks for signing up! Just one more step - check your <strong>email</strong> and
              click the link to
              <strong>verify your account</strong>.
            </p>

            <div className="w-full flex items-center justify-between">
              <p className="font-calibre-regular text-[18px] leading-[24px] text-primaryText">
                Don&apos;t see the email?
              </p>

              <Button
                className={`!h-[40px] !px-[25px] !text-[15px] ${buttonVariants({
                  variant: 'outLineWhiteBg',
                  size: 'sm',
                })}`}
                type="button"
                onClick={handleResend}
              >
                {isSended ? 'EMAIL SENT' : 'RESEND NOW'}
              </Button>
            </div>
          </div>
        ) : (
          <FormProvider {...formMethods}>
            {isLoading && !hasSubmitted && (
              <div className="absolute inset-0 z-[10]">
                <GlobalLoader color="#43382F" />
              </div>
            )}
            {!hasSubmitted && (
              <form id={formID} onSubmit={handleSubmit(onSubmit)}>
                {props?.form?.title ? (
                  <div>
                    <h2 className="text-[#43382F] text-[24px] sm:text-[30px] md:text-[36px] lg:text-[42px] xl:text-[48px] font-canela-medium mb-4">
                      {mainTitle}
                    </h2>
                  </div>
                ) : null}
                <div>
                  {formFromProps &&
                    formFromProps.fields &&
                    formFromProps.fields?.map((field, index) => {
                      const extendedField = { ...field } as ExtendedFormType
                      // eslint-disable-next-line @typescript-eslint/no-explicit-any
                      if (extendedField?.name?.toLowerCase() === 'password') {
                        extendedField.blockType = 'password' as 'text'
                      }
                      const Field: React.FC<any> =
                        fields?.[extendedField.blockType as keyof typeof fields]

                      const itIsLogin = authProvided === 'login'
                      let isFieldRenderable = true
                      if (itIsLogin) {
                        if (
                          !extendedField?.name?.includes('email') &&
                          !extendedField?.name?.includes('password')
                        ) {
                          isFieldRenderable = false
                        }
                      }

                      if (Field && isFieldRenderable) {
                        return (
                          <div
                            className={` ${inputWrapperClassName ? inputWrapperClassName : 'mb-6 last:mb-0'}`}
                            key={index}
                          >
                            <Field
                              form={formFromProps}
                              {...field}
                              {...formMethods}
                              control={control}
                              errors={errors}
                              register={register}
                            />
                          </div>
                        )
                      }
                      return null
                    })}
                </div>

                <Button
                  form={formID}
                  type="submit"
                  variant="default"
                  className={`mt-8 w-full uppercase font-calibre-semibold !text-[20px] !`}
                >
                  {authProvided === 'login' ? 'Log in' : submitButtonLabel}
                </Button>

                {authProvided === 'login' && (
                  <div className="w-full my-2 flex">
                    <Link href="/forgotten-password">
                      <button className="text-primaryText underline text-center text-base mx-auto">
                        Forgot your password?
                      </button>
                    </Link>
                  </div>
                )}

                <div className="w-full flex justify-center items-center h-[50px] relative">
                  <div className="absolute top-[50%] translate-y-[-50%] left-0 w-full h-[1px] bg-[#B4AAA1] z-[1]"></div>
                  <p className="w-fit px-3 text-center bg-primaryCream font-calibre-regular text-[18px]  relative z-[2]">
                    OR
                  </p>
                </div>

                <button
                  className="w-full bg-white rounded-[8px] border-[1px] border-white flex justify-center items-center gap-2  h-[50px] hover:bg-white/30 transition-colors duration-300 ease-in-out"
                  onClick={() => handleSocialLogin('google')}
                  type="button"
                >
                  <GenericImage
                    src="/google.png"
                    alt="Google logo"
                    wrapperClassName="w-6 aspect-square relative"
                    fill
                    imageClassName="w-full h-full object-contain"
                  />

                  <p className="font-calibre-regular text-[18px]  text-primaryText">
                    Log in with Google
                  </p>
                </button>

                {error?.message && (
                  <div className="text-red-600 text-[18px] font-calibre-regular my-4">{`${error.message || ''}`}</div>
                )}

                <div className="w-full flex items-center mt-8 gap-4 justify-between">
                  <p className="text-[14px] xl:text-[18px] font-calibre-regular text-primaryText">
                    {authProvided === 'login'
                      ? 'Not part of the YA Family yet?'
                      : 'Already have an account?'}
                  </p>
                  <Button
                    type="button"
                    variant="outLineWhiteBg"
                    onClick={() =>
                      setAuthProvided((prev) => (prev === 'login' ? 'register' : 'login'))
                    }
                    className="!h-[32px] !text-[15px] !uppercase !px-[25px]"
                  >
                    {authProvided === 'login' ? 'Sign up' : 'Log in'}
                  </Button>
                </div>
              </form>
            )}
          </FormProvider>
        )}
      </div>
    </div>
  )
}
