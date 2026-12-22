"use client";
import {
  AppBar,
  Box,
  Typography,
  Avatar,
  Container,
  Drawer,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Stack,
} from "@mui/material";
import Link from "next/link";
import ButtonBlue from "./components/SHARED/ButtonBlue";
import Image from "next/image";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import { BRANDS, HEAD_LINK } from "./constant/home";
import { useState } from "react";
import MenuIcon from "@mui/icons-material/Menu";

export default function Home() {
  const [open, setOpen] = useState(false);

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  const DrawerList = (
    <Box sx={{ width: 250 }} role='presentation' onClick={toggleDrawer(false)}>
      <List>
        {HEAD_LINK.map((val) => {
          return (
            <ListItem key={val.id} disablePadding>
              <ListItemButton>
                <Link href={val.url} key={val.id}>
                  <ListItemText
                    className='text-[#464555] text-[14px]'
                    primary={val.title}
                  />
                </Link>
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );
  return (
    <Box>
      <AppBar
        className='h-16 bg-white flex justify-center p-6'
        position='static'
        elevation={1}
      >
        <Box className='w-full flex justify-between'>
          <Box className='flex items-center gap-4'>
            <IconButton
              size='large'
              edge='start'
              aria-label='menu'
              sx={{ color: "#4F46E5" }}
              onClick={toggleDrawer(true)}
              className='flex md:hidden'
            >
              <MenuIcon />
            </IconButton>
            <Box className='hidden md:flex bg-[#4F46E5] w-8 h-8 rounded-lg items-center justify-center'>
              <Typography className='text-[18px]'>A</Typography>
            </Box>
            <Typography className='text-black text-[18px] font-bold hidden sm:flex'>
              AI Omnichannel
            </Typography>
            <Stack className='hidden md:flex' direction={"row"} spacing={2}>
              {HEAD_LINK.map((val) => {
                return (
                  <Link href={val.url} key={val.id}>
                    <Typography className='text-[#464555] text-[14px]'>
                      {val.title}
                    </Typography>
                  </Link>
                );
              })}
            </Stack>
          </Box>
          <Box className='flex items-center gap-4'>
            <Link href={"/"} className='hidden md:flex'>
              <Typography className='text-[#464555] text-[14px]'>
                Login
              </Typography>
            </Link>
            <ButtonBlue
              background='#4F46E5'
              text='Start Free Trail'
              height='34px'
            />
            <IconButton sx={{ p: 0 }}>
              <Avatar
                alt='Remy Sharp'
                sx={{ bgcolor: "#3525CD" }}
                src='/assets/images/personIcon.png'
                slotProps={{
                  img: { className: "w-[18px] h-[18px]" },
                }}
              />
            </IconButton>
          </Box>
        </Box>

        <Drawer open={open} onClose={toggleDrawer(false)}>
          {DrawerList}
        </Drawer>
      </AppBar>

      <Container
        className='bg-[#E0E7FF]/30 flex flex-col items-center'
        sx={{ background: "red", pt: "32px" }}
        maxWidth='xl'
      >
        <Box className='flex gap-2 bg-white items-center justify-center p-1 rounded-2xl w-fit pl-5 pr-5'>
          <Image
            src='/assets/images/flashIcon.png'
            alt='flashIcon'
            width={"13"}
            height={"13"}
          />
          <Typography className='text-[12px] text-[#3525CD]'>
            DESIGNED FOR THAI AESTHETIC CLINICS & MODERN RETAILERS
          </Typography>
        </Box>
        <Box sx={{ mt: "24px" }}>
          <Typography className='sm:text-[34px] lg:text-[44px] text-[32px] font-bold'>
            Turn Every LINE & Facebook Inquiry Into
          </Typography>
          <Typography className='sm:text-[32px] lg:text-[44px] text-[30px] font-bold md:text-center'>
            <span className='text-[#3525CD]'>Booked Clinic Patients</span> with
            24/7 AI
          </Typography>
        </Box>
        <Box sx={{ mt: "20px" }}>
          <Typography className='text-[15px] text-[#464555]'>
            Automate Thai polite consultations (ค่ะ/ครับ), clinical protocol
            guardrails, and Google/Wongnai
          </Typography>
          <Typography className='text-[15px] text-[#464555] md:text-center'>
            review replies in real time with zero hallucinations.
          </Typography>
        </Box>
        <Box sx={{ mt: "32px" }}>
          <ButtonBlue
            endIcon={<ArrowRightAltIcon />}
            background='#4F46E5'
            text='Start 14-Day Free Trial'
            height='48px'
          />
          <Typography className='text-[#464555] text-[10px] mt-2'>
            No credit card required • 5-min LINE OA setup
          </Typography>
        </Box>
        <Box sx={{ mt: "88px" }}>
          <Stack
            direction={"row"}
            sx={{
              justifyContent: "center",
              alignItems: "center",
              mb: "24px",
            }}
          >
            <Typography className='text-[12px] text-[#464555]'>
              TRUSTED BY 450+ AESTHETIC CLINICS ACROSS BANGKOK, CHIANG MAI &
              PHUKET
            </Typography>
          </Stack>

          <Grid
            container
            spacing={2}
            sx={{
              width: { lg: 1000 },
            }}
          >
            {BRANDS.map((val) => {
              return (
                <Grid size={{ xs: 12, sm: 4, md: 4, lg: 2 }} key={val.id}>
                  <Stack direction={"row"} spacing={1}>
                    <Image
                      alt={val.title}
                      src={val.src}
                      width={22}
                      height={22}
                      style={{ width: "auto", height: "auto" }}
                    />
                    <Typography sx={{ fontSize: "18px" }}>
                      {val.title}
                    </Typography>
                  </Stack>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
